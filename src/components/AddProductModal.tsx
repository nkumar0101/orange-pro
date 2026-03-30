import { useEffect, useState } from 'react'
import { Product } from '../types'

interface AddProductModalProps {
  isOpen: boolean
  onClose: () => void
  onAdd: (product: Product) => void
  nextId: number
}

const CATEGORIES = ['Audio', 'Accessories', 'Wearables', 'Home', 'Tech', 'Fashion']

const EMPTY = { name: '', price: '', description: '', image: '', category: CATEGORIES[0] }

export default function AddProductModal({ isOpen, onClose, onAdd, nextId }: AddProductModalProps) {
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState<Partial<typeof EMPTY>>({})

  useEffect(() => {
    if (!isOpen) return
    setForm(EMPTY)
    setErrors({})
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  function validate() {
    const e: Partial<typeof EMPTY> = {}
    if (!form.name.trim()) e.name = 'Required'
    if (!form.price || isNaN(Number(form.price)) || Number(form.price) <= 0) e.price = 'Enter a valid price'
    if (!form.description.trim()) e.description = 'Required'
    if (!form.image.trim()) e.image = 'Required'
    return e
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    const product: Product = {
      id: nextId,
      name: form.name.trim(),
      price: parseFloat(Number(form.price).toFixed(2)),
      description: form.description.trim(),
      image: form.image.trim(),
      category: form.category,
    }
    onAdd(product)
    onClose()
  }

  function field(key: keyof typeof EMPTY, value: string) {
    setForm((f) => ({ ...f, [key]: value }))
    setErrors((e) => ({ ...e, [key]: undefined }))
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal add-product-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <h2 className="add-product-title">Add New Product</h2>

        <form className="add-product-form" onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                placeholder="Product name"
                value={form.name}
                onChange={(e) => field('name', e.target.value)}
              />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>
            <div className="form-group">
              <label>Price ($)</label>
              <input
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={form.price}
                onChange={(e) => field('price', e.target.value)}
              />
              {errors.price && <span className="form-error">{errors.price}</span>}
            </div>
          </div>

          <div className="form-group">
            <label>Category</label>
            <select value={form.category} onChange={(e) => field('category', e.target.value)}>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              rows={3}
              placeholder="Short product description"
              value={form.description}
              onChange={(e) => field('description', e.target.value)}
            />
            {errors.description && <span className="form-error">{errors.description}</span>}
          </div>

          <div className="form-group">
            <label>Image URL</label>
            <input
              type="url"
              placeholder="https://..."
              value={form.image}
              onChange={(e) => field('image', e.target.value)}
            />
            {errors.image && <span className="form-error">{errors.image}</span>}
          </div>

          {form.image && (
            <div className="image-preview">
              <img src={form.image} alt="Preview" onError={(e) => (e.currentTarget.style.display = 'none')} />
            </div>
          )}

          <div className="form-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>Cancel</button>
            <button type="submit" className="add-btn">Add Product</button>
          </div>
        </form>
      </div>
    </div>
  )
}
