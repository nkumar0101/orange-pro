import { useState } from 'react'
import { Product, CartItem } from './types'
import { products as initialProducts, categories as initialCategories } from './data/products'
import Header from './components/Header'
import ProductCard from './components/ProductCard'
import ProductModal from './components/ProductModal'
import AddProductModal from './components/AddProductModal'
import Cart from './components/Cart'

export default function App() {
  const [productList, setProductList] = useState<Product[]>(initialProducts)
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [cartOpen, setCartOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [addProductOpen, setAddProductOpen] = useState(false)

  const categories = ['All', ...Array.from(new Set(productList.map((p) => p.category)))]

  function handleAddProduct(product: Product) {
    setProductList((prev) => [product, ...prev])
  }

  function addToCart(product: Product) {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id)
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        )
      }
      return [...prev, { product, quantity: 1 }]
    })
    setCartOpen(true)
  }

  function updateQuantity(productId: number, delta: number) {
    setCartItems((prev) =>
      prev
        .map((i) => (i.product.id === productId ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    )
  }

  function removeItem(productId: number) {
    setCartItems((prev) => prev.filter((i) => i.product.id !== productId))
  }

  const filtered = productList.filter((p) => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="app">
      <Header cartItems={cartItems} onCartClick={() => setCartOpen(true)} />

      <main className="main">
        <section className="hero">
          <div className="hero-text">
            <h1>Curated goods,<br />crafted for you.</h1>
            <p>Discover premium products for everyday living.</p>
          </div>
        </section>

        <section className="shop-section">
          <div className="section-header">
            <h2 className="section-title">All Products</h2>
            <button className="add-product-btn" onClick={() => setAddProductOpen(true)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              New Product
            </button>
          </div>

          <div className="filters">
            <div className="category-pills">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`pill ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
            <input
              className="search-input"
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {filtered.length === 0 ? (
            <div className="no-results">No products found.</div>
          ) : (
            <div className="product-grid">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} onAddToCart={addToCart} onViewDetail={setSelectedProduct} />
              ))}
            </div>
          )}
        </section>
      </main>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
      />

      <AddProductModal
        isOpen={addProductOpen}
        onClose={() => setAddProductOpen(false)}
        onAdd={handleAddProduct}
        nextId={productList.length + 1}
      />

      <Cart
        items={cartItems}
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={updateQuantity}
        onRemove={removeItem}
      />

      <footer className="footer">
        <p>© 2026 Orange Pro. All rights reserved.</p>
      </footer>
    </div>
  )
}
