import React, { useState, useEffect, useMemo } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Header from './components/Header';
import Cart from './components/Cart';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import { ShoppingBag, ArrowRight } from 'lucide-react';

function App() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Toast Notification
  const [toastMessage, setToastMessage] = useState(null);

  // Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [maxPrice, setMaxPrice] = useState(25000);
  const [minRating, setMinRating] = useState(0);
  const [onlyDiscounts, setOnlyDiscounts] = useState(false);
  const [sortBy, setSortBy] = useState('');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Fetch products and categories on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          fetch('http://localhost:3001/api/products'),
          fetch('http://localhost:3001/api/categories')
        ]);

        if (!productsRes.ok || !categoriesRes.ok) {
          throw new Error('Falha ao buscar dados do servidor.');
        }

        const productsData = await productsRes.json();
        const categoriesData = await categoriesRes.json();

        setProducts(productsData);
        setCategories(categoriesData);

        // Find absolute max price
        if (productsData.length > 0) {
          const highestPrice = Math.max(...productsData.map(p => p.price));
          const roundedMax = Math.ceil(highestPrice / 1000) * 1000;
          setMaxPrice(roundedMax);
        }

        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Compute available brands & stats
  const { brands, brandCounts, categoryCounts, absoluteMaxPrice } = useMemo(() => {
    const brandMap = {};
    const catMap = { 'Todos': products.length };
    let highest = 25000;

    products.forEach(p => {
      // Brands
      if (p.brand) {
        brandMap[p.brand] = (brandMap[p.brand] || 0) + 1;
      }
      // Categories
      if (p.category) {
        catMap[p.category] = (catMap[p.category] || 0) + 1;
      }
      if (p.price > highest) {
        highest = p.price;
      }
    });

    const uniqueBrands = Object.keys(brandMap).sort();
    return {
      brands: uniqueBrands,
      brandCounts: brandMap,
      categoryCounts: catMap,
      absoluteMaxPrice: Math.ceil(highest / 1000) * 1000
    };
  }, [products]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.brand?.toLowerCase().includes(query) ||
        p.category?.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (activeCategory !== 'Todos') {
      result = result.filter(p => p.category === activeCategory);
    }

    // Brand filter
    if (selectedBrands.length > 0) {
      result = result.filter(p => selectedBrands.includes(p.brand));
    }

    // Max Price filter
    result = result.filter(p => p.price <= maxPrice);

    // Min Rating filter
    if (minRating > 0) {
      result = result.filter(p => p.rating >= minRating);
    }

    // Only discounts
    if (onlyDiscounts) {
      result = result.filter(p => p.originalPrice && p.originalPrice > p.price);
    }

    // Sorting
    switch (sortBy) {
      case 'price_asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }

    return result;
  }, [products, searchQuery, activeCategory, selectedBrands, maxPrice, minRating, onlyDiscounts, sortBy]);

  // Brand toggle handler
  const handleToggleBrand = (brand) => {
    setSelectedBrands(prev => 
      prev.includes(brand) 
        ? prev.filter(b => b !== brand) 
        : [...prev, brand]
    );
  };

  // Reset all filters
  const handleResetFilters = () => {
    setActiveCategory('Todos');
    setSelectedBrands([]);
    setMaxPrice(absoluteMaxPrice);
    setMinRating(0);
    setOnlyDiscounts(false);
    setSearchQuery('');
  };

  // Count active filters
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (activeCategory !== 'Todos') count++;
    if (selectedBrands.length > 0) count += selectedBrands.length;
    if (maxPrice < absoluteMaxPrice) count++;
    if (minRating > 0) count++;
    if (onlyDiscounts) count++;
    if (searchQuery.trim()) count++;
    return count;
  }, [activeCategory, selectedBrands, maxPrice, absoluteMaxPrice, minRating, onlyDiscounts, searchQuery]);

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  const handleAddToCart = (product) => {
    const cartItem = { ...product, cartItemId: Date.now() + Math.random() };
    setCartItems(prev => [...prev, cartItem]);
    showToast(`"${product.name}" adicionado ao carrinho!`);
  };

  const handleRemoveFromCart = (cartItemId) => {
    setCartItems(prev => prev.filter(item => item.cartItemId !== cartItemId));
  };

  const handleSearchChange = (query) => {
    setSearchQuery(query);
    if (window.location.pathname !== '/') {
      navigate('/');
    }
  };

  return (
    <div className="app-container">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="toast-notification">
          <div className="toast-content">
            <span className="toast-icon">
              <ShoppingBag size={18} className="text-accent" />
            </span>
            <span className="toast-text">{toastMessage}</span>
          </div>
          <button 
            type="button" 
            className="toast-action"
            onClick={() => {
              setIsCartOpen(true);
              setToastMessage(null);
            }}
          >
            <span>Ver Carrinho</span>
            <ArrowRight size={13} />
          </button>
        </div>
      )}

      <Header 
        cartItemCount={cartItems.length} 
        onOpenCart={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        onClearSearch={() => setSearchQuery('')}
      />
      
      <main className="main-content">
        <Routes>
          <Route 
            path="/" 
            element={
              <HomePage
                products={products}
                categories={categories}
                categoryCounts={categoryCounts}
                brands={brands}
                brandCounts={brandCounts}
                absoluteMaxPrice={absoluteMaxPrice}
                activeCategory={activeCategory}
                onSelectCategory={setActiveCategory}
                selectedBrands={selectedBrands}
                onToggleBrand={handleToggleBrand}
                maxPrice={maxPrice}
                onChangeMaxPrice={setMaxPrice}
                minRating={minRating}
                onSelectMinRating={setMinRating}
                onlyDiscounts={onlyDiscounts}
                onToggleOnlyDiscounts={() => setOnlyDiscounts(prev => !prev)}
                sortBy={sortBy}
                onSortChange={setSortBy}
                searchQuery={searchQuery}
                onClearSearch={() => setSearchQuery('')}
                onResetFilters={handleResetFilters}
                activeFiltersCount={activeFiltersCount}
                filteredProducts={filteredProducts}
                loading={loading}
                error={error}
                onAddToCart={handleAddToCart}
                isMobileFilterOpen={isMobileFilterOpen}
                setIsMobileFilterOpen={setIsMobileFilterOpen}
              />
            } 
          />
          <Route 
            path="/produto/:id" 
            element={
              <ProductDetailsPage 
                products={products} 
                onAddToCart={handleAddToCart} 
              />
            } 
          />
        </Routes>
      </main>

      <Footer />

      <Cart 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onRemoveItem={handleRemoveFromCart}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}

export default App;
