import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Star, 
  Heart, 
  ShoppingBag, 
  Check, 
  Truck, 
  Zap, 
  Flame, 
  Crown, 
  Gamepad2, 
  Sparkles, 
  Eye 
} from 'lucide-react';

const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1511707171634-5f897ff02560?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";

function ProductCard({ product, onAddToCart }) {
  const navigate = useNavigate();
  const [added, setAdded] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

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

  const installmentPrice = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(product.price / 10);

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <Star 
        key={i} 
        size={12} 
        fill={i < Math.floor(rating) ? '#fbbf24' : 'none'} 
        color="#fbbf24" 
        strokeWidth={1.5}
      />
    ));
  };

  const getBadgeClass = (badge) => {
    if (!badge) return '';
    switch (badge) {
      case 'Oferta': return 'sale';
      case 'Mais Vendido': return 'best-seller';
      case 'Premium': return 'premium';
      case 'Gamer': return 'gamer';
      default: return 'sale';
    }
  };

  const getBadgeIcon = (badge) => {
    if (!badge) return null;
    switch (badge) {
      case 'Oferta': return <Zap size={13} />;
      case 'Mais Vendido': return <Flame size={13} />;
      case 'Premium': return <Crown size={13} />;
      case 'Gamer': return <Gamepad2 size={13} />;
      default: return <Sparkles size={13} />;
    }
  };

  const handleCardClick = () => {
    navigate(`/produto/${product.id}`);
  };

  const handleAdd = (e) => {
    e.stopPropagation();
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div className="product-card" onClick={handleCardClick}>
      <div className="product-card-top-tags">
        {product.badge && (
          <span className={`product-badge ${getBadgeClass(product.badge)}`}>
            <span className="badge-icon">{getBadgeIcon(product.badge)}</span>
            <span>{product.badge}</span>
          </span>
        )}
        
        <button 
          type="button" 
          className={`favorite-btn ${isFavorite ? 'active' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            setIsFavorite(!isFavorite);
          }}
          aria-label={isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
          title={isFavorite ? 'Remover dos favoritos' : 'Salvar nos favoritos'}
        >
          <Heart 
            size={16} 
            fill={isFavorite ? '#ef4444' : 'none'} 
            color={isFavorite ? '#ef4444' : 'currentColor'} 
          />
        </button>
      </div>
      
      <div className="product-image-container">
        <img 
          src={product.image} 
          alt={product.name} 
          className="product-image"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
        />
        <div className="image-overlay-glow"></div>
        <div className="card-quick-view-overlay">
          <span className="quick-view-text">
            <Eye size={14} />
            <span>Ver Detalhes</span>
          </span>
        </div>
      </div>
      
      <div className="product-info">
        <div className="product-meta-header">
          <span className="product-category">{product.category}</span>
          <span className="product-brand-tag">{product.brand}</span>
        </div>

        <h3 className="product-name" title={product.name}>{product.name}</h3>
        <p className="product-description">{product.description}</p>
        
        <div className="product-rating">
          <div className="stars">
            {renderStars(product.rating)}
          </div>
          <span className="rating-score">{product.rating}</span>
          <span className="rating-reviews">({product.reviews} avaliações)</span>
        </div>
        
        <div className="product-footer">
          <div className="price-group">
            {formattedOriginal ? (
              <div className="price-top-row">
                <span className="original-price">{formattedOriginal}</span>
                {discount > 0 && (
                  <span className="discount-tag">-{discount}%</span>
                )}
              </div>
            ) : (
              <div className="free-shipping-tag">
                <Truck size={12} />
                <span>Frete Grátis</span>
              </div>
            )}
            
            <div className="main-price-row">
              <span className="product-price">{formattedPrice}</span>
            </div>
            <span className="installment-text">
              10x de <strong>{installmentPrice}</strong>
            </span>
          </div>

          <button 
            type="button"
            className={`btn ${added ? 'btn-added' : 'btn-primary'}`}
            onClick={handleAdd}
          >
            {added ? (
              <>
                <Check size={14} strokeWidth={3} />
                <span>No Carrinho</span>
              </>
            ) : (
              <>
                <ShoppingBag size={14} strokeWidth={2.5} />
                <span>Comprar</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
