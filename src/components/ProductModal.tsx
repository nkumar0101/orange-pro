import { useEffect } from 'react'
import { Product } from '../types'

interface ProductModalProps {
  product: Product | null
  onClose: () => void
  onAddToCart: (product: Product) => void
}

export default function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  useEffect(() => {
    if (!product) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [product, onClose])

  if (!product) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="modal-image-wrap">
          {product.badge && (
            <span className={`badge badge-${product.badge.toLowerCase().replace(' ', '-')}`}>
              {product.badge}
            </span>
          )}
          <img src={product.image} alt={product.name} className="modal-image" />
        </div>

        <div className="modal-body">
          <span className="product-category">{product.category}</span>
          <h2 className="modal-title">{product.name}</h2>
          <p className="modal-description">{product.description}</p>
          <div className="modal-footer">
            <span className="modal-price">${product.price.toFixed(2)}</span>
            <button
              className="add-btn"
              onClick={() => { onAddToCart(product); onClose() }}
            >
              Add to cart
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
