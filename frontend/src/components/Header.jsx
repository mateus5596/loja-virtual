import React from 'react';
import { Zap, Search, X, ShoppingBag, Sparkles } from 'lucide-react';

function Header({ cartItemCount, onOpenCart, searchQuery, onSearchChange, onClearSearch }) {
  return (
    <>
      {/* Announcement Ribbon */}
      <div className="announcement-bar">
        <div className="announcement-content">
          <span className="announcement-badge">
            <Sparkles size={11} className="badge-sparkle-icon" />
            <span>NOVIDADE</span>
          </span>
          <span>Cupom <strong className="coupon-code">TECH10</strong> para 10% OFF na primeira compra • Frete Grátis acima de R$ 299</span>
        </div>
      </div>

      <header className="header">
        <div className="header-inner">
          <a href="/" className="header-logo">
            <img src="/logo.jpg" alt="ElectroStore Logomarca" className="brand-logo-badge" />
            <span className="logo-text">Electro<span className="logo-accent">Store</span></span>
          </a>
          
          <div className="search-container">
            <Search size={17} className="search-icon" />
            <input
              type="text"
              className="search-input"
              placeholder="Buscar produtos, marcas, modelos..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
            />
            {searchQuery ? (
              <button 
                type="button" 
                className="search-clear-btn" 
                onClick={onClearSearch}
                aria-label="Limpar busca"
              >
                <X size={14} />
              </button>
            ) : (
              <span className="search-kbd-hint">⌘K</span>
            )}
          </div>
          
          <div className="header-actions">
            <button className="cart-button" onClick={onOpenCart} aria-label="Abrir carrinho">
              <div className="cart-icon-wrap">
                <ShoppingBag size={19} />
                {cartItemCount > 0 && (
                  <span className="cart-badge">{cartItemCount}</span>
                )}
              </div>
              <span className="cart-btn-label">Carrinho</span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
