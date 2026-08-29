import React, { useState } from 'react';
import { 
  X, 
  Star, 
  ShoppingBag, 
  Truck, 
  ShieldCheck, 
  RotateCcw, 
  Zap, 
  CreditCard, 
  Check, 
  Share2, 
  Heart 
} from 'lucide-react';

function ProductModal({ product, isOpen, onClose, onAddToCart }) {
  const [added, setAdded] = useState(false);
  const [selectedTab, setSelectedTab] = useState('specs');
  const [isLiked, setIsLiked] = useState(false);

  if (!isOpen || !product) return null;

  const formattedPrice = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(product.price);

  const formattedOriginal = product.originalPrice
    ? new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.originalPrice)
    : null;

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAdd = () => {
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="product-modal-overlay" onClick={handleOverlayClick}>
      <div className="product-modal-container">
        <button 
          type="button" 
          className="product-modal-close-btn" 
          onClick={onClose}
          aria-label="Fechar detalhes"
        >
          <X size={20} />
        </button>

        <div className="product-modal-grid">
          {/* Left: Product Media Gallery */}
          <div className="modal-gallery-col">
            <div className="modal-main-image-wrap">
              <img src={product.image} alt={product.name} className="modal-main-image" />
              <button 
                type="button" 
                className={`modal-favorite-btn ${isLiked ? 'active' : ''}`}
                onClick={() => setIsLiked(!isLiked)}
              >
                <Heart size={18} fill={isLiked ? '#ef4444' : 'none'} color={isLiked ? '#ef4444' : 'currentColor'} />
              </button>
            </div>

            <div className="modal-trust-badges">
              <div className="modal-trust-item">
                <Truck size={16} />
                <span>Frete Grátis acima de R$ 299</span>
              </div>
              <div className="modal-trust-item">
                <ShieldCheck size={16} />
                <span>Garantia de 12 Meses</span>
              </div>
              <div className="modal-trust-item">
                <RotateCcw size={16} />
                <span>Devolução em 7 dias</span>
              </div>
            </div>
          </div>

          {/* Right: Product Details & Purchase */}
          <div className="modal-info-col">
            <div className="modal-meta-row">
              <span className="modal-category-badge">{product.category}</span>
              <span className="modal-brand-badge">{product.brand}</span>
              {product.badge && (
                <span className="modal-highlight-badge">{product.badge}</span>
              )}
            </div>

            <h1 className="modal-product-title">{product.name}</h1>

            <div className="modal-rating-row">
              <div className="modal-stars">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    fill={i < Math.floor(product.rating) ? '#fbbf24' : 'none'} 
                    color="#fbbf24" 
                  />
                ))}
              </div>
              <span className="modal-rating-score">{product.rating}</span>
              <span className="modal-reviews-count">({product.reviews} avaliações de compradores)</span>
            </div>

            {/* Price Box */}
            <div className="modal-price-box">
              {formattedOriginal && (
                <div className="modal-orig-row">
                  <span className="modal-orig-price">{formattedOriginal}</span>
                  {discount > 0 && (
                    <span className="modal-discount-pill">Economize {discount}%</span>
                  )}
                </div>
              )}
              <div className="modal-current-price">{formattedPrice}</div>
              <div className="modal-installment-info">
                <CreditCard size={15} />
                <span>ou até <strong>10x de {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.price / 10)}</strong> sem juros no cartão</span>
              </div>
              <div className="modal-pix-info">
                <Zap size={14} />
                <span>5% de desconto no Pix à vista</span>
              </div>
            </div>

            {/* Tabs (Description / Specs / Delivery) */}
            <div className="modal-tabs">
              <button 
                type="button" 
                className={`modal-tab-btn ${selectedTab === 'specs' ? 'active' : ''}`}
                onClick={() => setSelectedTab('specs')}
              >
                Especificações
              </button>
              <button 
                type="button" 
                className={`modal-tab-btn ${selectedTab === 'desc' ? 'active' : ''}`}
                onClick={() => setSelectedTab('desc')}
              >
                Descrição
              </button>
            </div>

            <div className="modal-tab-content">
              {selectedTab === 'specs' ? (
                <div className="modal-specs-list">
                  <div className="spec-row">
                    <span className="spec-label">Marca</span>
                    <span className="spec-value">{product.brand}</span>
                  </div>
                  <div className="spec-row">
                    <span className="spec-label">Categoria</span>
                    <span className="spec-value">{product.category}</span>
                  </div>
                  <div className="spec-row">
                    <span className="spec-label">Disponibilidade</span>
                    <span className="spec-value spec-in-stock">✓ Em Estoque (Pronta Entrega)</span>
                  </div>
                  <div className="spec-row">
                    <span className="spec-label">Garantia</span>
                    <span className="spec-value">12 Meses Oficial do Fabricante</span>
                  </div>
                </div>
              ) : (
                <p className="modal-full-desc">{product.description}</p>
              )}
            </div>

            {/* Action buttons */}
            <div className="modal-action-row">
              <button 
                type="button" 
                className={`btn modal-buy-btn ${added ? 'btn-added' : 'btn-primary'}`}
                onClick={handleAdd}
              >
                {added ? (
                  <>
                    <Check size={18} />
                    <span>Adicionado com Sucesso!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag size={18} />
                    <span>Adicionar ao Carrinho</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductModal;
