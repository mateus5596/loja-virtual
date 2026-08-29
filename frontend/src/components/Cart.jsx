import React from 'react';
import { 
  ShoppingBag, 
  X, 
  Sparkles, 
  Plus, 
  Minus, 
  Trash2, 
  Lock, 
  CreditCard, 
  ShieldCheck, 
  Zap, 
  ArrowRight 
} from 'lucide-react';

function Cart({ isOpen, onClose, cartItems, onRemoveItem, onAddToCart }) {
  // Group items by product id and calculate quantities
  const groupedItems = cartItems.reduce((acc, item) => {
    const existing = acc.find(g => g.id === item.id);
    if (existing) {
      existing.quantity += 1;
      existing.cartItemIds.push(item.cartItemId);
    } else {
      acc.push({
        ...item,
        quantity: 1,
        cartItemIds: [item.cartItemId]
      });
    }
    return acc;
  }, []);

  const subtotal = cartItems.reduce((sum, item) => sum + item.price, 0);
  const itemCount = cartItems.length;

  const FREE_SHIPPING_THRESHOLD = 299;
  const progressPercent = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const formatBRL = (value) => new Intl.NumberFormat('pt-BR', { 
    style: 'currency', 
    currency: 'BRL' 
  }).format(value);

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className={`cart-overlay ${isOpen ? 'open' : ''}`} onClick={handleOverlayClick}>
      <div className="cart-sidebar">
        {/* Header */}
        <div className="cart-header">
          <div className="cart-header-title-wrap">
            <ShoppingBag size={20} className="text-accent" />
            <h2 className="cart-title">Carrinho de Compras</h2>
            <span className="cart-count-pill">{itemCount}</span>
          </div>
          <button className="close-btn" onClick={onClose} aria-label="Fechar carrinho">
            <X size={18} />
          </button>
        </div>

        {/* Free Shipping Progress */}
        <div className="cart-shipping-tracker">
          <div className="shipping-tracker-header">
            {subtotal >= FREE_SHIPPING_THRESHOLD ? (
              <span className="shipping-goal-reached">
                <Sparkles size={14} className="inline-icon" />
                <span>Parabéns! Você tem <strong>FRETE GRÁTIS</strong></span>
              </span>
            ) : (
              <span>
                Faltam <strong>{formatBRL(remainingForFreeShipping)}</strong> para <strong>Frete Grátis</strong>
              </span>
            )}
            <span className="shipping-tracker-percent">{progressPercent}%</span>
          </div>
          <div className="shipping-progress-bar">
            <div 
              className="shipping-progress-fill" 
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>
        
        {/* Cart Items List */}
        <div className="cart-items">
          {groupedItems.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-cart-icon-wrap">
                <ShoppingBag size={48} strokeWidth={1.5} />
              </div>
              <h3>Seu carrinho está vazio</h3>
              <p>Explore nosso catálogo e adicione os melhores produtos de tecnologia.</p>
              <button className="btn btn-primary" onClick={onClose} style={{ marginTop: '1.25rem' }}>
                <span>Explorar Produtos</span>
                <ArrowRight size={16} />
              </button>
            </div>
          ) : (
            groupedItems.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-image" />
                <div className="cart-item-info">
                  <div className="cart-item-category">{item.category}</div>
                  <h4 className="cart-item-name">{item.name}</h4>
                  <div className="cart-item-price-row">
                    <span className="cart-item-price">{formatBRL(item.price)}</span>
                    {item.quantity > 1 && (
                      <span className="cart-item-unit-total">
                        Total: {formatBRL(item.price * item.quantity)}
                      </span>
                    )}
                  </div>

                  <div className="cart-item-quantity-controls">
                    <button 
                      type="button" 
                      className="qty-btn"
                      onClick={() => onRemoveItem(item.cartItemIds[item.cartItemIds.length - 1])}
                      title="Diminuir quantidade"
                    >
                      <Minus size={13} />
                    </button>
                    <span className="qty-value">{item.quantity}</span>
                    <button 
                      type="button" 
                      className="qty-btn"
                      onClick={() => onAddToCart(item)}
                      title="Aumentar quantidade"
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                </div>

                <button 
                  type="button"
                  className="remove-btn" 
                  onClick={() => onRemoveItem(item.cartItemIds[item.cartItemIds.length - 1])}
                  title="Remover item"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))
          )}
        </div>
        
        {/* Footer Summary */}
        {groupedItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-summary">
              <div className="cart-summary-row">
                <span>Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'itens'})</span>
                <span>{formatBRL(subtotal)}</span>
              </div>
              <div className="cart-summary-row">
                <span>Frete</span>
                <span className="free-shipping-text">
                  {subtotal >= FREE_SHIPPING_THRESHOLD ? 'Grátis' : 'R$ 29,90'}
                </span>
              </div>
              <div className="cart-summary-row discount-row">
                <span>Cupom TECH10 aplicado</span>
                <span className="discount-value">-10% no checkout</span>
              </div>
              <div className="cart-total">
                <span>Total estimado</span>
                <span className="total-value">
                  {formatBRL(subtotal >= FREE_SHIPPING_THRESHOLD ? subtotal : subtotal + 29.90)}
                </span>
              </div>
            </div>

            <button className="checkout-btn">
              <Lock size={17} />
              <span>Finalizar Compra Segura</span>
            </button>

            <div className="cart-guarantees">
              <div className="guarantee-item">
                <ShieldCheck size={13} />
                <span>Pagamento 100% Criptografado & Seguro</span>
              </div>
              <div className="guarantee-item">
                <CreditCard size={13} />
                <span>Pix Instantâneo, Cartão em até 10x ou Boleto</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;
