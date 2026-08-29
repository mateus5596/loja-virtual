import React from 'react';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import ProductShowcase from '../components/ProductShowcase';
import FilterSidebar from '../components/FilterSidebar';
import { 
  Truck, 
  ShieldCheck, 
  CreditCard, 
  Zap, 
  SlidersHorizontal, 
  Search, 
  X 
} from 'lucide-react';

function HomePage({
  products = [],
  categories = [],
  categoryCounts = {},
  brands = [],
  brandCounts = {},
  absoluteMaxPrice = 25000,
  activeCategory,
  onSelectCategory,
  selectedBrands,
  onToggleBrand,
  maxPrice,
  onChangeMaxPrice,
  minRating,
  onSelectMinRating,
  onlyDiscounts,
  onToggleOnlyDiscounts,
  sortBy,
  onSortChange,
  searchQuery,
  onClearSearch,
  onResetFilters,
  activeFiltersCount,
  filteredProducts = [],
  loading,
  error,
  onAddToCart,
  isMobileFilterOpen,
  setIsMobileFilterOpen
}) {
  const navigate = useNavigate();

  const handleOpenProduct = (prod) => {
    navigate(`/produto/${prod.id}`);
  };

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-eyebrow">
          <span className="hero-eyebrow-dot"></span>
          Lançamentos Oficiais 2026
        </div>
        <h1 className="hero-title">O Ápice da Tecnologia</h1>
        <p className="hero-subtitle">
          Descubra os eletrônicos mais avançados do mundo com entrega expressa, nota fiscal e garantia oficial de até 12 meses.
        </p>

        {/* Benefits Grid */}
        <div className="benefits-grid">
          <div className="benefit-card">
            <div className="benefit-icon-wrap">
              <Truck size={22} className="text-accent" />
            </div>
            <div className="benefit-text">
              <strong>Frete Grátis</strong>
              <span>Para todo o Brasil acima de R$ 299</span>
            </div>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon-wrap">
              <ShieldCheck size={22} className="text-accent" />
            </div>
            <div className="benefit-text">
              <strong>Garantia Oficial</strong>
              <span>12 meses direto de fábrica</span>
            </div>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon-wrap">
              <CreditCard size={22} className="text-accent" />
            </div>
            <div className="benefit-text">
              <strong>10x Sem Juros</strong>
              <span>Ou 5% de desconto no Pix</span>
            </div>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon-wrap">
              <Zap size={22} className="text-accent" />
            </div>
            <div className="benefit-text">
              <strong>Envio Expresso</strong>
              <span>Despacho seguro em 24h</span>
            </div>
          </div>
        </div>
      </section>

      {/* SHOWROOM / AREA DE SHOW DOS PRODUTOS */}
      {!loading && products.length > 0 && (
        <ProductShowcase 
          products={products} 
          onAddToCart={onAddToCart}
          onOpenModal={handleOpenProduct}
        />
      )}

      {error && (
        <div className="error-message">
          <p>⚠️ {error}</p>
          <p>Certifique-se de que o backend está rodando na porta 3001.</p>
        </div>
      )}

      {loading ? (
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <span className="loading-text">Carregando catálogo de produtos...</span>
        </div>
      ) : (
        <div className="store-layout" id="catalogo">
          {/* LEFT SIDEBAR: FILTERS */}
          <FilterSidebar
            categories={categories}
            categoryCounts={categoryCounts}
            selectedCategory={activeCategory}
            onSelectCategory={onSelectCategory}
            brands={brands}
            brandCounts={brandCounts}
            selectedBrands={selectedBrands}
            onToggleBrand={onToggleBrand}
            maxPriceLimit={absoluteMaxPrice}
            currentMaxPrice={maxPrice}
            onChangeMaxPrice={onChangeMaxPrice}
            minRating={minRating}
            onSelectMinRating={onSelectMinRating}
            onlyDiscounts={onlyDiscounts}
            onToggleOnlyDiscounts={onToggleOnlyDiscounts}
            onResetFilters={onResetFilters}
            activeFiltersCount={activeFiltersCount}
            isOpenMobile={isMobileFilterOpen}
            onCloseMobile={() => setIsMobileFilterOpen(false)}
          />

          {/* RIGHT SIDE: PRODUCTS & CATALOG CONTROLS */}
          <section className="catalog-area">
            {/* Topbar: Result count, Mobile Filter Button, Sort Selector */}
            <div className="catalog-topbar">
              <div className="catalog-topbar-left">
                <button 
                  type="button" 
                  className="mobile-filter-trigger-btn"
                  onClick={() => setIsMobileFilterOpen(true)}
                >
                  <SlidersHorizontal size={16} />
                  <span>Filtros</span>
                  {activeFiltersCount > 0 && (
                    <span className="filter-pill-count">{activeFiltersCount}</span>
                  )}
                </button>

                <div className="results-info">
                  <span className="results-count-number">{filteredProducts.length}</span>
                  <span className="results-count-text">
                    {filteredProducts.length === 1 ? 'produto encontrado' : 'produtos encontrados'}
                  </span>
                </div>
              </div>

              <div className="catalog-topbar-right">
                <label htmlFor="sort-select" className="sort-label">Ordenar:</label>
                <select 
                  id="sort-select"
                  className="sort-select" 
                  value={sortBy} 
                  onChange={(e) => onSortChange(e.target.value)}
                >
                  <option value="">Destaques</option>
                  <option value="price_asc">Menor preço</option>
                  <option value="price_desc">Maior preço</option>
                  <option value="rating">Melhor avaliação</option>
                  <option value="name">Nome A-Z</option>
                </select>
              </div>
            </div>

            {/* Active Filter Chips Pills */}
            {activeFiltersCount > 0 && (
              <div className="active-filters-bar">
                <span className="active-filters-title">Filtros aplicados:</span>
                <div className="active-filter-tags">
                  {searchQuery && (
                    <span className="active-tag">
                      Busca: "{searchQuery}"
                      <button type="button" onClick={onClearSearch} aria-label="Remover busca">
                        <X size={12} />
                      </button>
                    </span>
                  )}
                  {activeCategory !== 'Todos' && (
                    <span className="active-tag">
                      {activeCategory}
                      <button type="button" onClick={() => onSelectCategory('Todos')} aria-label="Remover filtro categoria">
                        <X size={12} />
                      </button>
                    </span>
                  )}
                  {selectedBrands.map(b => (
                    <span key={b} className="active-tag">
                      {b}
                      <button type="button" onClick={() => onToggleBrand(b)} aria-label={`Remover filtro ${b}`}>
                        <X size={12} />
                      </button>
                    </span>
                  ))}
                  {maxPrice < absoluteMaxPrice && (
                    <span className="active-tag">
                      Até R$ {maxPrice.toLocaleString('pt-BR')}
                      <button type="button" onClick={() => onChangeMaxPrice(absoluteMaxPrice)} aria-label="Remover filtro preço">
                        <X size={12} />
                      </button>
                    </span>
                  )}
                  {minRating > 0 && (
                    <span className="active-tag">
                      ★ {minRating}+
                      <button type="button" onClick={() => onSelectMinRating(0)} aria-label="Remover filtro avaliação">
                        <X size={12} />
                      </button>
                    </span>
                  )}
                  {onlyDiscounts && (
                    <span className="active-tag">
                      Em promoção
                      <button type="button" onClick={onToggleOnlyDiscounts} aria-label="Remover filtro promoção">
                        <X size={12} />
                      </button>
                    </span>
                  )}
                  <button 
                    type="button" 
                    className="clear-all-tags-btn"
                    onClick={onResetFilters}
                  >
                    Limpar todos
                  </button>
                </div>
              </div>
            )}

            {/* Product Grid on the right side */}
            <div className="product-grid">
              {filteredProducts.length === 0 ? (
                <div className="no-results">
                  <div className="no-results-icon-wrap">
                    <Search size={48} strokeWidth={1.5} />
                  </div>
                  <h3>Nenhum produto corresponde aos filtros</h3>
                  <p>Tente ajustar os critérios de preço, categoria ou marcas selecionadas.</p>
                  <button 
                    type="button" 
                    className="btn btn-primary" 
                    style={{ marginTop: '1rem' }}
                    onClick={onResetFilters}
                  >
                    Limpar todos os filtros
                  </button>
                </div>
              ) : (
                filteredProducts.map(product => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onAddToCart={onAddToCart}
                    onOpenModal={() => handleOpenProduct(product)}
                  />
                ))
              )}
            </div>
          </section>
        </div>
      )}
    </>
  );
}

export default HomePage;
