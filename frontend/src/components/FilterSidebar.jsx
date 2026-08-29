import React from 'react';
import { 
  SlidersHorizontal, 
  RotateCcw, 
  X, 
  Smartphone, 
  Laptop, 
  Headphones, 
  Watch, 
  Layers, 
  Zap, 
  Check, 
  Star, 
  Tag 
} from 'lucide-react';

function FilterSidebar({
  categories = [],
  categoryCounts = {},
  selectedCategory = 'Todos',
  onSelectCategory,
  brands = [],
  brandCounts = {},
  selectedBrands = [],
  onToggleBrand,
  maxPriceLimit = 25000,
  currentMaxPrice,
  onChangeMaxPrice,
  minRating = 0,
  onSelectMinRating,
  onlyDiscounts = false,
  onToggleOnlyDiscounts,
  onResetFilters,
  activeFiltersCount = 0,
  isOpenMobile = false,
  onCloseMobile
}) {
  const formattedPriceLimit = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0
  }).format(currentMaxPrice);

  const getCategoryIcon = (cat) => {
    switch (cat) {
      case 'Smartphones': return <Smartphone size={16} />;
      case 'Laptops': return <Laptop size={16} />;
      case 'Fones de Ouvido': return <Headphones size={16} />;
      case 'Smartwatches': return <Watch size={16} />;
      case 'Todos': return <Layers size={16} />;
      default: return <Zap size={16} />;
    }
  };

  return (
    <>
      {/* Backdrop for mobile */}
      {isOpenMobile && (
        <div 
          className="filter-sidebar-backdrop" 
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside className={`filter-sidebar ${isOpenMobile ? 'mobile-open' : ''}`}>
        <div className="filter-sidebar-header">
          <div className="filter-title-wrap">
            <div className="filter-header-icon">
              <SlidersHorizontal size={16} />
            </div>
            <h3>Filtros</h3>
            {activeFiltersCount > 0 && (
              <span className="filter-count-badge">{activeFiltersCount}</span>
            )}
          </div>

          <div className="filter-header-actions">
            {activeFiltersCount > 0 && (
              <button 
                type="button" 
                className="filter-reset-btn" 
                onClick={onResetFilters}
              >
                <RotateCcw size={12} />
                <span>Limpar</span>
              </button>
            )}
            {/* Close button on mobile */}
            <button 
              type="button" 
              className="filter-close-mobile-btn" 
              onClick={onCloseMobile}
              aria-label="Fechar filtros"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="filter-sidebar-content">
          {/* CATEGORIAS */}
          <div className="filter-section">
            <div className="filter-section-header">
              <h4 className="filter-section-title">Categorias</h4>
            </div>
            <div className="filter-category-list">
              <button
                type="button"
                className={`filter-category-item ${selectedCategory === 'Todos' ? 'active' : ''}`}
                onClick={() => onSelectCategory('Todos')}
              >
                <span className="cat-item-left">
                  <span className="cat-icon">{getCategoryIcon('Todos')}</span>
                  <span className="cat-name">Todas as categorias</span>
                </span>
                <span className="cat-count">{categoryCounts['Todos'] || 0}</span>
              </button>

              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-category-item ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => onSelectCategory(cat)}
                >
                  <span className="cat-item-left">
                    <span className="cat-icon">{getCategoryIcon(cat)}</span>
                    <span className="cat-name">{cat}</span>
                  </span>
                  <span className="cat-count">{categoryCounts[cat] || 0}</span>
                </button>
              ))}
            </div>
          </div>

          {/* FAIXA DE PREÇO */}
          <div className="filter-section">
            <div className="filter-section-header">
              <h4 className="filter-section-title">Preço Máximo</h4>
              <span className="price-display">{formattedPriceLimit}</span>
            </div>
            <div className="price-slider-wrap">
              <input
                type="range"
                min="500"
                max={maxPriceLimit}
                step="250"
                value={currentMaxPrice}
                onChange={(e) => onChangeMaxPrice(Number(e.target.value))}
                className="price-range-slider"
              />
              <div className="price-slider-labels">
                <span>R$ 500</span>
                <span>{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(maxPriceLimit)}</span>
              </div>
            </div>

            <div className="price-quick-tags">
              <button 
                type="button" 
                className={`price-tag-chip ${currentMaxPrice === 3000 ? 'active' : ''}`}
                onClick={() => onChangeMaxPrice(3000)}
              >
                Até R$ 3.000
              </button>
              <button 
                type="button" 
                className={`price-tag-chip ${currentMaxPrice === 8000 ? 'active' : ''}`}
                onClick={() => onChangeMaxPrice(8000)}
              >
                Até R$ 8.000
              </button>
              <button 
                type="button" 
                className={`price-tag-chip ${currentMaxPrice === 15000 ? 'active' : ''}`}
                onClick={() => onChangeMaxPrice(15000)}
              >
                Até R$ 15.000
              </button>
            </div>
          </div>

          {/* MARCAS */}
          {brands.length > 0 && (
            <div className="filter-section">
              <h4 className="filter-section-title">Marcas</h4>
              <div className="filter-brand-list">
                {brands.map((brand) => {
                  const isChecked = selectedBrands.includes(brand);
                  return (
                    <label key={brand} className={`filter-checkbox-label ${isChecked ? 'checked' : ''}`}>
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => onToggleBrand(brand)}
                        className="filter-checkbox"
                      />
                      <span className="checkbox-custom">
                        {isChecked && <Check size={11} strokeWidth={3.5} />}
                      </span>
                      <span className="brand-name">{brand}</span>
                      <span className="brand-count">({brandCounts[brand] || 0})</span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          {/* AVALIAÇÃO MÍNIMA */}
          <div className="filter-section">
            <h4 className="filter-section-title">Avaliação Mínima</h4>
            <div className="rating-options">
              {[
                { label: 'Todas as avaliações', val: 0, starsCount: 0 },
                { label: '4.5 ou mais', val: 4.5, starsCount: 5 },
                { label: '4.0 ou mais', val: 4.0, starsCount: 4 },
                { label: '3.5 ou mais', val: 3.5, starsCount: 3 }
              ].map(opt => (
                <button
                  key={opt.val}
                  type="button"
                  className={`rating-option-btn ${minRating === opt.val ? 'active' : ''}`}
                  onClick={() => onSelectMinRating(opt.val)}
                >
                  <span className="rating-stars-label">
                    {opt.starsCount > 0 && (
                      <span className="stars-gold-wrap">
                        {[...Array(opt.starsCount)].map((_, i) => (
                          <Star key={i} size={12} fill="#fbbf24" color="#fbbf24" />
                        ))}
                      </span>
                    )}
                    <span>{opt.label}</span>
                  </span>
                  {minRating === opt.val && (
                    <span className="rating-check-icon">
                      <Check size={14} strokeWidth={3} />
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* PROMOÇÕES */}
          <div className="filter-section">
            <h4 className="filter-section-title">Vantagens & Ofertas</h4>
            <label className={`filter-toggle-label ${onlyDiscounts ? 'active' : ''}`}>
              <div className="toggle-switch">
                <input
                  type="checkbox"
                  checked={onlyDiscounts}
                  onChange={onToggleOnlyDiscounts}
                />
                <span className="toggle-slider"></span>
              </div>
              <div className="toggle-info">
                <span className="toggle-text">Apenas em Oferta</span>
                <span className="toggle-sub">Itens com desconto ativo</span>
              </div>
            </label>
          </div>
        </div>

        {/* Mobile apply button */}
        {isOpenMobile && (
          <div className="filter-mobile-footer">
            <button 
              type="button" 
              className="btn btn-primary filter-apply-btn"
              onClick={onCloseMobile}
            >
              Aplicar Filtros ({categoryCounts[selectedCategory] || 0})
            </button>
          </div>
        )}
      </aside>
    </>
  );
}

export default FilterSidebar;
