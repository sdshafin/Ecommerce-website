import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import { SearchIcon, CloseIcon } from '../components/Icons.jsx';
import { products, categories } from '../data/products.js';

// Products Page
// Displays all 24 sample products with category filters, live search, and price sorting.
function Products({ onAddToCart }) {
  const [searchParams, setSearchParams] = useSearchParams();

  // Initialize filter states from URL query params (so links like /products?category=Fashion work)
  const initialCategory = searchParams.get('category') || 'All';
  const initialSearch = searchParams.get('search') || '';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [sortBy, setSortBy] = useState('featured');

  // Keep local state updated whenever the URL query parameters change (e.g. from Navbar search)
  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'All');
    setSearchTerm(searchParams.get('search') || '');
  }, [searchParams]);

  // Update URL when user clicks a category filter chip
  const handleCategoryChange = (categoryName) => {
    setSelectedCategory(categoryName);
    const nextParams = new URLSearchParams(searchParams);
    if (categoryName === 'All') {
      nextParams.delete('category');
    } else {
      nextParams.set('category', categoryName);
    }
    setSearchParams(nextParams, { replace: true });
  };

  // Update URL as user searches
  const handleSearchChange = (value) => {
    setSearchTerm(value);
    const nextParams = new URLSearchParams(searchParams);
    if (value.trim()) {
      nextParams.set('search', value);
    } else {
      nextParams.delete('search');
    }
    setSearchParams(nextParams, { replace: true });
  };

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSearchTerm('');
    setSortBy('featured');
    setSearchParams({}, { replace: true });
  };

  // Filter and sort products efficiently using useMemo
  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    const filtered = products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });

    const sorted = [...filtered];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating);
    } else {
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return sorted;
  }, [selectedCategory, searchTerm, sortBy]);

  const categoryOptions = ['All', ...categories.map((c) => c.name)];
  const hasActiveFilters = selectedCategory !== 'All' || searchTerm.trim() !== '' || sortBy !== 'featured';

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1 className="page-header__title">
            {selectedCategory === 'All' ? 'All Products' : selectedCategory}
          </h1>
          <p className="page-header__subtitle">
            Browse {products.length} curated items across electronics, fashion,
            footwear, home &amp; living, beauty, and accessories.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Toolbar: Search, Count, Sort & Category Chips */}
          <div className="toolbar">
            <div className="toolbar__top">
              <div className="toolbar__search">
                <SearchIcon size={17} />
                <input
                  type="search"
                  placeholder="Filter products by name or keyword..."
                  value={searchTerm}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  aria-label="Filter products"
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => handleSearchChange('')}
                    aria-label="Clear filter search"
                  >
                    <CloseIcon size={15} />
                  </button>
                )}
              </div>

              <div className="toolbar__controls">
                <span className="toolbar__count">
                  Showing <strong>{filteredProducts.length}</strong> of{' '}
                  {products.length} products
                </span>

                <label htmlFor="sort-select" className="sr-only">
                  Sort products
                </label>
                <select
                  id="sort-select"
                  className="toolbar__select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>

            <div className="filter-chips" role="group" aria-label="Filter by category">
              {categoryOptions.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-chip ${selectedCategory === cat ? 'is-active' : ''}`}
                  onClick={() => handleCategoryChange(cat)}
                >
                  {cat}
                </button>
              ))}

              {hasActiveFilters && (
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={handleResetFilters}
                >
                  Reset filters
                </button>
              )}
            </div>
          </div>

          {/* Conditional Rendering: Products Grid or Empty State */}
          {filteredProducts.length > 0 ? (
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span className="empty-state__icon">
                <SearchIcon size={28} />
              </span>
              <h2 className="empty-state__title">No matching products found</h2>
              <p className="empty-state__text">
                We couldn&apos;t find any products matching &ldquo;{searchTerm}&rdquo;
                in {selectedCategory}. Try adjusting your search or clearing filters.
              </p>
              <button type="button" className="btn btn--primary" onClick={handleResetFilters}>
                Show All Products
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default Products;
