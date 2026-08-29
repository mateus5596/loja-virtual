import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Star, 
  ShoppingBag, 
  Truck, 
  ShieldCheck, 
  RotateCcw, 
  CreditCard, 
  Zap, 
  Heart, 
  Share2, 
  Check, 
  ChevronRight, 
  Box, 
  Sparkles, 
  Tag 
} from 'lucide-react';
import ProductCard from '../components/ProductCard';

const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1511707171634-5f897ff02560?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";

function ProductDetailsPage({ products = [], onAddToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedTab, setSelectedTab] = useState('specs');
  const [isFavorite, setIsFavorite] = useState(false);
  const [added, setAdded] = useState(false);
  const [selectedVariant, setSelectedVariant] = useState('256GB');
  const [selectedColor, setSelectedColor] = useState('Titanium Preto');
  const [cepInput, setCepInput] = useState('');
  const [shippingCalculated, setShippingCalculated] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setLoading(true);
    
    // Find in products list or fetch from API
    const found = products.find(p => String(p.id) === String(id));
    if (found) {
      setProduct(found);
      setLoading(false);
    } else {
      fetch(`http://localhost:3001/api/products/${id}`)
        .then(res => {
          if (!res.ok) throw new Error('Produto não encontrado');
          return res.json();
        })
        .then(data => {
          setProduct(data);
          setLoading(false);
        })
        .catch(() => {
          // fallback search
          const retry = products.find(p => String(p.id) === String(id));
          setProduct(retry || null);
          setLoading(false);
        });
    }
  }, [id, products]);

  if (loading) {
    return (
      <div className="product-details-container loading-wrap">
        <div className="loading-spinner"></div>
        <p>Carregando detalhes do produto...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-details-container not-found-wrap">
        <h2>Produto não encontrado</h2>
        <p>O produto solicitado não está disponível ou foi descontinuado.</p>
        <Link to="/" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
          <ArrowLeft size={16} />
          <span>Voltar para o Catálogo</span>
        </Link>
      </div>
    );
  }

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

  const installmentValue = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(product.price / 10);

  const pixPrice = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(product.price * 0.95);

  const relatedProducts = products
    .filter(p => p.id !== product.id && (p.category === product.category || p.brand === product.brand))
    .slice(0, 4);

  const handleAdd = () => {
    for (let i = 0; i < quantity; i++) {
      onAddToCart(product);
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const handleCalculateShipping = (e) => {
    e.preventDefault();
    if (cepInput.trim().length >= 8) {
      setShippingCalculated(true);
    }
  };

  return (
    <div className="product-details-page">
      {/* Breadcrumb Header */}
      <div className="details-breadcrumb-bar">
        <Link to="/" className="breadcrumb-back-btn">
          <ArrowLeft size={16} />
          <span>Voltar para a Loja</span>
        </Link>
        <div className="breadcrumb-trail">
          <Link to="/">Início</Link>
          <ChevronRight size={13} />
          <span>{product.category}</span>
          <ChevronRight size={13} />
          <span className="breadcrumb-current">{product.name}</span>
        </div>
      </div>

      <div className="details-main-grid">
        {/* Left Column: Visual Showcase Gallery */}
        <div className="details-gallery-col">
          <div className="details-stage-card">
            <div className="details-image-glow"></div>
            
            <img 
              src={product.image} 
              alt={product.name} 
              className="details-main-image"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = FALLBACK_IMAGE;
              }}
            />

            <button 
              type="button" 
              className={`details-favorite-btn ${isFavorite ? 'active' : ''}`}
              onClick={() => setIsFavorite(!isFavorite)}
              aria-label={isFavorite ? 'Remover dos favoritos' : 'Favoritar'}
            >
              <Heart size={18} fill={isFavorite ? '#ef4444' : 'none'} color={isFavorite ? '#ef4444' : 'currentColor'} />
            </button>
          </div>

          {/* Value props under gallery */}
          <div className="details-guarantees-grid">
            <div className="details-guarantee-card">
              <Truck size={20} className="guarantee-icon" />
              <div>
                <strong>Frete Grátis</strong>
                <span>Envio rápido rastreado</span>
              </div>
            </div>
            <div className="details-guarantee-card">
              <ShieldCheck size={20} className="guarantee-icon" />
              <div>
                <strong>Garantia Oficial</strong>
                <span>12 meses de proteção</span>
              </div>
            </div>
            <div className="details-guarantee-card">
              <RotateCcw size={20} className="guarantee-icon" />
              <div>
                <strong>Devolução Fácil</strong>
                <span>Até 7 dias sem custos</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Information & Purchasing Options */}
        <div className="details-info-col">
          <div className="details-badge-row">
            <span className="details-category-pill">{product.category}</span>
            <span className="details-brand-pill">{product.brand}</span>
            {product.badge && (
              <span className="details-highlight-pill">
                <Sparkles size={13} />
                <span>{product.badge}</span>
              </span>
            )}
          </div>

          <h1 className="details-product-title">{product.name}</h1>

          {/* Rating */}
          <div className="details-rating-bar">
            <div className="stars">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  size={15} 
                  fill={i < Math.floor(product.rating) ? '#fbbf24' : 'none'} 
                  color="#fbbf24" 
                />
              ))}
            </div>
            <span className="details-rating-score">{product.rating}</span>
            <span className="details-reviews-count">({product.reviews} avaliações de clientes verificados)</span>
          </div>

          {/* Pricing Box */}
          <div className="details-price-box">
            {formattedOriginal && (
              <div className="details-price-original-row">
                <span className="details-original-price">{formattedOriginal}</span>
                <span className="details-discount-pill">-{discount}% OFF</span>
              </div>
            )}

            <div className="details-price-main-row">
              <span className="details-main-price">{formattedPrice}</span>
              <span className="details-stock-status">✓ Em Estoque</span>
            </div>

            <div className="details-payment-installments">
              <CreditCard size={16} className="text-accent" />
              <span>
                em até <strong>10x de {installmentValue}</strong> sem juros no cartão de crédito
              </span>
            </div>

            <div className="details-payment-pix">
              <Zap size={16} className="text-success" />
              <span>
                ou <strong>{pixPrice}</strong> à vista no Pix (5% de desconto exclusivo)
              </span>
            </div>
          </div>

          {/* Variant Selector (e.g. Storage/Color) */}
          <div className="details-options-section">
            <div className="details-option-group">
              <label className="details-option-label">Capacidade / Modelo:</label>
              <div className="details-variant-chips">
                {['128GB', '256GB', '512GB', '1TB'].map((v) => (
                  <button
                    key={v}
                    type="button"
                    className={`variant-chip ${selectedVariant === v ? 'active' : ''}`}
                    onClick={() => setSelectedVariant(v)}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            <div className="details-option-group">
              <label className="details-option-label">Cor / Acabamento: <strong>{selectedColor}</strong></label>
              <div className="details-color-swatches">
                {[
                  { name: 'Titanium Preto', bg: '#1c1c1e' },
                  { name: 'Prata Estelar', bg: '#e5e5ea' },
                  { name: 'Azul Titânio', bg: '#243a5e' },
                  { name: 'Grafite', bg: '#3a3a3c' }
                ].map((color) => (
                  <button
                    key={color.name}
                    type="button"
                    className={`color-swatch-btn ${selectedColor === color.name ? 'active' : ''}`}
                    style={{ backgroundColor: color.bg }}
                    onClick={() => setSelectedColor(color.name)}
                    title={color.name}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Quantity & Buy Actions */}
          <div className="details-cta-actions">
            <div className="details-quantity-control">
              <button 
                type="button" 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
              >
                −
              </button>
              <span className="details-qty-number">{quantity}</span>
              <button 
                type="button" 
                onClick={() => setQuantity(quantity + 1)}
              >
                +
              </button>
            </div>

            <button 
              type="button" 
              className={`btn details-add-cart-btn ${added ? 'btn-added' : 'btn-primary'}`}
              onClick={handleAdd}
            >
              {added ? (
                <>
                  <Check size={18} strokeWidth={3} />
                  <span>Adicionado ao Carrinho!</span>
                </>
              ) : (
                <>
                  <ShoppingBag size={18} />
                  <span>Adicionar ao Carrinho</span>
                </>
              )}
            </button>
          </div>

          {/* Shipping Simulator (CEP) */}
          <div className="details-shipping-box">
            <form onSubmit={handleCalculateShipping} className="shipping-form">
              <label htmlFor="cep" className="shipping-label">
                <Truck size={16} />
                <span>Simulador de Frete:</span>
              </label>
              <div className="shipping-input-row">
                <input
                  id="cep"
                  type="text"
                  placeholder="00000-000"
                  maxLength={9}
                  value={cepInput}
                  onChange={(e) => setCepInput(e.target.value)}
                  className="shipping-input"
                />
                <button type="submit" className="shipping-submit-btn">
                  Calcular
                </button>
              </div>
            </form>

            {shippingCalculated && (
              <div className="shipping-results">
                <div className="shipping-option">
                  <div className="shipping-opt-title">
                    <strong>Express (Sedex Prioritário)</strong>
                    <span>Receba em até 2 dias úteis</span>
                  </div>
                  <span className="shipping-opt-price free">GRÁTIS</span>
                </div>
                <div className="shipping-option">
                  <div className="shipping-opt-title">
                    <strong>Padrão Econômico</strong>
                    <span>Receba em 4 a 6 dias úteis</span>
                  </div>
                  <span className="shipping-opt-price free">GRÁTIS</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tabs Section: Specifications & Description */}
      <div className="details-tabs-section">
        <div className="details-tabs-nav">
          <button 
            type="button" 
            className={`details-tab-nav-btn ${selectedTab === 'specs' ? 'active' : ''}`}
            onClick={() => setSelectedTab('specs')}
          >
            Especificações Técnicas
          </button>
          <button 
            type="button" 
            className={`details-tab-nav-btn ${selectedTab === 'desc' ? 'active' : ''}`}
            onClick={() => setSelectedTab('desc')}
          >
            Descrição Completa
          </button>
        </div>

        <div className="details-tab-body">
          {selectedTab === 'specs' ? (
            <div className="details-specs-table">
              <div className="spec-table-row">
                <span className="spec-col-label">Nome do Modelo</span>
                <span className="spec-col-val">{product.name}</span>
              </div>
              <div className="spec-table-row">
                <span className="spec-col-label">Fabricante / Marca</span>
                <span className="spec-col-val">{product.brand}</span>
              </div>
              <div className="spec-table-row">
                <span className="spec-col-label">Categoria</span>
                <span className="spec-col-val">{product.category}</span>
              </div>
              <div className="spec-table-row">
                <span className="spec-col-label">Garantia</span>
                <span className="spec-col-val">12 meses com assistência oficial</span>
              </div>
              <div className="spec-table-row">
                <span className="spec-col-label">Condição</span>
                <span className="spec-col-val">Novo, lacrado com nota fiscal e homologação Anatel</span>
              </div>
              <div className="spec-table-row">
                <span className="spec-col-label">Itens Inclusos</span>
                <span className="spec-col-val">Produto original, cabo de carregamento, manual e termo de garantia</span>
              </div>
            </div>
          ) : (
            <div className="details-full-description">
              <p>{product.description}</p>
              <p>
                Equipamento projetado para máxima produtividade, durabilidade e desempenho tecnológico de última geração. 
                Compre com a segurança da <strong>ElectroStore</strong>, distribuidor autorizado com entrega garantida em todo o território nacional.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Related Products Showcase */}
      {relatedProducts.length > 0 && (
        <div className="details-related-section">
          <div className="related-header">
            <h3 className="related-title">Quem viu este produto também comprou</h3>
            <span className="related-sub">Sugestões baseadas na sua escolha</span>
          </div>

          <div className="product-grid">
            {relatedProducts.map(p => (
              <ProductCard 
                key={p.id} 
                product={p} 
                onAddToCart={onAddToCart}
                onOpenModal={() => navigate(`/produto/${p.id}`)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductDetailsPage;
