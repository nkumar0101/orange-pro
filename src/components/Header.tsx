import { CartItem } from '../types'

interface HeaderProps {
  cartItems: CartItem[]
  onCartClick: () => void
}

export default function Header({ cartItems, onCartClick }: HeaderProps) {
  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo">
          <span className="logo-dot" />
          Orange Pro
        </div>
        <nav className="nav">
          <a href="#">Shop</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </nav>
        <button className="cart-btn" onClick={onCartClick}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 01-8 0" />
          </svg>
          {totalCount > 0 && <span className="cart-count">{totalCount}</span>}
        </button>
      </div>
    </header>
  )
}
