import { Product } from '../types'

interface ProductCardProps {
  product: Product
  onAddToCart: (product: Product) => void
  onViewDetail: (product: Product) => void
}

export default function ProductCard({ product, onAddToCart, onViewDetail }: ProductCardProps) {
  return (
    <div className="product-card" onClick={() => onViewDetail(product)} style={{ cursor: 'pointer' }}>
      {product.badge && (
        <span className={`badge badge-${product.badge.toLowerCase().replace(' ', '-')}`}>
          {product.badge}
        </span>
      )}
      <div className="product-image-wrap">
        <img src={product.image} alt={product.name} className="product-image" loading="lazy" />
      </div>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-footer">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <button className="add-btn" onClick={(e) => { e.stopPropagation(); onAddToCart(product) }}>
            Add to cart
          </button>
        </div>
      </div>
    </div>
  )
}
