import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import {
  ArrowRightIcon,
  TruckIcon,
  RefreshIcon,
  ShieldIcon,
  HeadphonesIcon,
  CheckCircleIcon,
} from '../components/Icons.jsx';
import { products, categories, heroBanner } from '../data/products.js';

// Home Page
// Includes: Hero banner, trust strip, popular categories, featured products, promo banner.
function Home({ onAddToCart }) {
  const featuredProducts = products.filter((item) => item.featured).slice(0, 8);

  const getCategoryCount = (categoryName) =>
    products.filter((item) => item.category === categoryName).length;

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <span className="hero__eyebrow">
              <span className="hero__dot" />
              New Season Collection 2026
            </span>
            <h1 className="hero__title">
              Everyday essentials, <span>effortlessly</span> elevated.
            </h1>
            <p className="hero__subtitle">
              Discover curated tech, timeless apparel, modern footwear, and home
              goods designed for comfort, quality, and clean everyday style.
            </p>
            <div className="hero__actions">
              <Link to="/products" className="btn btn--primary btn--lg">
                <span>Shop All Products</span>
                <ArrowRightIcon size={18} />
              </Link>
              <Link to="/categories" className="btn btn--outline btn--lg">
                Browse Categories
              </Link>
            </div>
            <div className="hero__stats">
              <div>
                <div className="hero__stat-value">{products.length}+</div>
                <div className="hero__stat-label">Curated Products</div>
              </div>
              <div>
                <div className="hero__stat-value">{categories.length}</div>
                <div className="hero__stat-label">Popular Categories</div>
              </div>
              <div>
                <div className="hero__stat-value">4.8 ★</div>
                <div className="hero__stat-label">Average Rating</div>
              </div>
            </div>
          </div>

          <div className="hero__media">
            <div className="hero__image-frame">
              <img
                src={heroBanner}
                alt="Curated ShopEase lifestyle collection including headphones, sneakers, smartwatch, skincare, and tote bag"
                className="hero__image"
              />
            </div>
            <div className="hero__floating-card">
              <span className="hero__floating-icon">
                <CheckCircleIcon size={20} />
              </span>
              <div>
                <div className="hero__floating-title">Free Express Shipping</div>
                <div className="hero__floating-sub">On all orders over $75</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value / Trust Strip */}
      <section className="trust-strip" aria-label="Shopping benefits">
        <div className="container trust-strip__grid">
          <div className="trust-item">
            <span className="trust-item__icon">
              <TruckIcon size={21} />
            </span>
            <div>
              <div className="trust-item__title">Fast Delivery</div>
              <div className="trust-item__text">Free shipping over $75</div>
            </div>
          </div>
          <div className="trust-item">
            <span className="trust-item__icon">
              <RefreshIcon size={21} />
            </span>
            <div>
              <div className="trust-item__title">30-Day Returns</div>
              <div className="trust-item__text">Hassle-free exchanges</div>
            </div>
          </div>
          <div className="trust-item">
            <span className="trust-item__icon">
              <ShieldIcon size={21} />
            </span>
            <div>
              <div className="trust-item__title">Simulated Checkout</div>
              <div className="trust-item__text">Safe frontend-only demo</div>
            </div>
          </div>
          <div className="trust-item">
            <span className="trust-item__icon">
              <HeadphonesIcon size={21} />
            </span>
            <div>
              <div className="trust-item__title">24/7 Support</div>
              <div className="trust-item__text">Friendly customer care</div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="section">
        <div className="container">
          <div className="section__header">
            <div>
              <p className="section__eyebrow">Explore</p>
              <h2 className="section__title">Popular Categories</h2>
              <p className="section__subtitle">
                Find exactly what you need across our six curated departments.
              </p>
            </div>
            <Link to="/categories" className="section__link">
              <span>View all categories</span>
              <ArrowRightIcon size={16} />
            </Link>
          </div>

          <div className="categories-grid categories-grid--six">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={`/products?category=${encodeURIComponent(category.name)}`}
                className="category-card"
              >
                <div className="category-card__image-wrap">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="category-card__image"
                    loading="lazy"
                  />
                </div>
                <div className="category-card__body">
                  <h3 className="category-card__title">{category.name}</h3>
                  <p className="category-card__count">
                    {getCategoryCount(category.name)} products
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section section--alt">
        <div className="container">
          <div className="section__header">
            <div>
              <p className="section__eyebrow">Handpicked</p>
              <h2 className="section__title">Featured Products</h2>
              <p className="section__subtitle">
                Top-rated favorites loved by ShopEase shoppers.
              </p>
            </div>
            <Link to="/products" className="section__link">
              <span>See all {products.length} products</span>
              <ArrowRightIcon size={16} />
            </Link>
          </div>

          <div className="products-grid">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Seasonal Promo Banner */}
      <section className="section">
        <div className="container">
          <div className="promo-banner">
            <div>
              <p className="promo-banner__eyebrow">Limited Time Offer</p>
              <h2 className="promo-banner__title">
                Refresh your setup and save on bestsellers.
              </h2>
              <p className="promo-banner__text">
                From noise-cancelling headphones to minimalist homeware and
                comfortable footwear — browse our full catalog of {products.length}{' '}
                carefully selected products.
              </p>
              <Link to="/products" className="btn btn--lg promo-banner__btn">
                <span>Explore Full Catalog</span>
                <ArrowRightIcon size={18} />
              </Link>
            </div>
            <div className="promo-banner__highlight">
              <span className="promo-banner__big">20% OFF</span>
              <span className="promo-banner__code-label">
                Featured electronics &amp; apparel
              </span>
              <span className="promo-banner__code">DEMO SEASON</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
