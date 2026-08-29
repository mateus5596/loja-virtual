import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  ShoppingBag, 
  ArrowRight, 
  ChevronLeft, 
  ChevronRight, 
  Star, 
  ShieldCheck, 
  Truck, 
  Zap, 
  Flame, 
  Crown, 
  Gamepad2, 
  Cpu, 
  Camera, 
  BatteryCharging 
} from 'lucide-react';

const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1511707171634-5f897ff02560?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";

// Curated flagship highlights for the showcase
const SHOWCASE_HIGHLIGHTS = {
  1: [
    { icon: <Cpu size={14} />, label: "Chip A18 Pro 3nm" },
    { icon: <Camera size={14} />, label: "Câmera 48MP Pro" },
    { icon: <BatteryCharging size={14} />, label: "Bateria até 29h" }
  ],
  2: [
    { icon: <Sparkles size={14} />, label: "Galaxy AI 2.0" },
    { icon: <Camera size={14} />, label: "Sensor de 200MP" },
    { icon: <Zap size={14} />, label: "S Pen Inclusa" }
  ],
  4: [
    { icon: <Cpu size={14} />, label: "Chip M4 Max" },
    { icon: <Sparkles size={14} />, label: "36GB RAM Unificada" },
    { icon: <Zap size={14} />, label: "Tela Liquid XDR" }
  ],
  7: [
    { icon: <Zap size={14} />, label: "ANC Noise Cancelling" },
    { icon: <BatteryCharging size={14} />, label: "30 Horas de Bateria" },
    { icon: <Sparkles size={14} />, label: "Hi-Res Wireless Audio" }
  ]
};

function ProductShowcase({ products = [], onAddToCart }) {
  const navigate = useNavigate();

  // Curate 4 top flagship products
  const showcaseProducts = products
    .filter(p => [1, 2, 4, 7].includes(p.id) || p.badge === 'Mais Vendido' || p.badge === 'Premium')
    .slice(0, 4);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (showcaseProducts.length <= 1 || isHovered) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % showcaseProducts.length);
    }, 6500);
    return () => clearInterval(interval);
  }, [showcaseProducts.length, isHovered]);

  if (showcaseProducts.length === 0) return null;

  const current = showcaseProducts[currentIndex] || showcaseProducts[0];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % showcaseProducts.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + showcaseProducts.length) % showcaseProducts.length);
  };

  const handleGoToProduct = () => {
    navigate(`/produto/${current.id}`);
  };

  const formattedPrice = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(current.price);

  const formattedOriginal = current.originalPrice
    ? new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(current.originalPrice)
    : null;

  const discount = current.originalPrice
    ? Math.round(((current.originalPrice - current.price) / current.originalPrice) * 100)
    : 0;

  const pixPrice = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(current.price * 0.95);

  const currentHighlights = SHOWCASE_HIGHLIGHTS[current.id] || [
    { icon: <Zap size={14} />, label: "Alta Performance" },
    { icon: <Truck size={14} />, label: "Frete Grátis Express" },
    { icon: <ShieldCheck size={14} />, label: "Garantia Oficial 12M" }
  ];

  return (
    <section 
      className="product-showcase-section"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="showcase-card">
        {/* Ambient Lights */}
        <div className="showcase-glow-primary"></div>
        <div className="showcase-glow-secondary"></div>
        <div className="showcase-grid-texture"></div>

        <div className="showcase-card-grid">
          {/* LEFT: Copy, Pricing & CTAs */}
          <div className="showcase-info-col">
            <div className="showcase-eyebrow-row">
              <span className="showcase-eyebrow-tag">
                <span className="pulsing-neon-dot"></span>
                <span>DESTAQUE DA SEMANA</span>
              </span>
              <span className="showcase-brand-tag">{current.brand}</span>
              {current.badge && (
                <span className="showcase-badge-pill">
                  <Flame size={13} className="text-warning" />
                  <span>{current.badge}</span>
                </span>
              )}
            </div>

            <h2 
              className="showcase-title" 
              onClick={handleGoToProduct}
              title="Clique para ver detalhes"
            >
              {current.name}
            </h2>

            <p className="showcase-description">{current.description}</p>

            {/* Micro Innovations / Highlights */}
            <div className="showcase-highlights-grid">
              {currentHighlights.map((item, idx) => (
                <div key={idx} className="showcase-highlight-pill">
                  <span className="highlight-icon-wrap">{item.icon}</span>
                  <span className="highlight-text">{item.label}</span>
                </div>
              ))}
            </div>

            {/* Rating Bar */}
            <div className="showcase-rating-row">
              <div className="showcase-stars">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={14} 
                    fill={i < Math.floor(current.rating) ? '#fbbf24' : 'none'} 
                    color="#fbbf24" 
                  />
                ))}
              </div>
              <span className="rating-score">{current.rating}</span>
              <span className="rating-count">({current.reviews} avaliações verificadas)</span>
            </div>

            {/* Pricing Section */}
            <div className="showcase-pricing-box">
              {formattedOriginal && (
                <div className="showcase-orig-row">
                  <span className="showcase-old-price">{formattedOriginal}</span>
                  <span className="showcase-discount-badge">-{discount}% OFF</span>
                </div>
              )}

              <div className="showcase-price-main-row">
                <span className="showcase-price-val">{formattedPrice}</span>
                <span className="showcase-installment-pill">
                  10x de <strong>{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(current.price / 10)}</strong> s/ juros
                </span>
              </div>

              <div className="showcase-pix-discount-tag">
                <Zap size={14} className="text-success" />
                <span>ou <strong>{pixPrice}</strong> no Pix (5% de desconto à vista)</span>
              </div>
            </div>

            {/* Actions */}
            <div className="showcase-actions-row">
              <button 
                type="button" 
                className="btn btn-primary showcase-primary-btn"
                onClick={() => onAddToCart(current)}
              >
                <ShoppingBag size={18} />
                <span>Adicionar ao Carrinho</span>
              </button>

              <button 
                type="button" 
                className="btn showcase-secondary-btn"
                onClick={handleGoToProduct}
              >
                <span>Ver Detalhes</span>
                <ArrowRight size={17} />
              </button>
            </div>
          </div>

          {/* RIGHT: Floating Hero Product Stage */}
          <div className="showcase-visual-col">
            {/* Spotlight rings */}
            <div className="showcase-orbital-glow"></div>
            <div className="showcase-ring-inner"></div>
            <div className="showcase-ring-outer"></div>

            <div 
              className="showcase-product-stage" 
              onClick={handleGoToProduct}
              title="Clique para ver o produto em tela cheia"
            >
              <img 
                src={current.image} 
                alt={current.name} 
                className="showcase-hero-image"
                key={current.id}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = FALLBACK_IMAGE;
                }}
              />
              <div className="showcase-image-shadow"></div>
            </div>

            {/* Navigation Switcher Tabs */}
            <div className="showcase-switchers-bar">
              <button 
                type="button" 
                className="showcase-arrow-btn"
                onClick={handlePrev}
                aria-label="Produto anterior"
              >
                <ChevronLeft size={16} />
              </button>

              <div className="showcase-tab-cards">
                {showcaseProducts.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    className={`showcase-tab-item ${idx === currentIndex ? 'active' : ''}`}
                    onClick={() => setCurrentIndex(idx)}
                  >
                    <img 
                      src={p.image} 
                      alt={p.name}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = FALLBACK_IMAGE;
                      }}
                    />
                    <div className="tab-item-info">
                      <span className="tab-item-title">{p.brand}</span>
                      <span className="tab-item-price">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(p.price)}</span>
                    </div>
                    {idx === currentIndex && <span className="tab-active-bar"></span>}
                  </button>
                ))}
              </div>

              <button 
                type="button" 
                className="showcase-arrow-btn"
                onClick={handleNext}
                aria-label="Próximo produto"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductShowcase;
