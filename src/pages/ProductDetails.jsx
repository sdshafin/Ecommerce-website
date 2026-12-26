import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import StarRating from '../components/StarRating.jsx';
import QuantityControl from '../components/QuantityControl.jsx';
import ProductCard from '../components/ProductCard.jsx';
import {
  CheckCircleIcon,
  CartIcon,
  TruckIcon,
  RefreshIcon,
  ShieldIcon,
} from '../components/Icons.jsx';
import { products } from '../data/products.js';

// Product Details Page
// Reads the dynamic `:id` route parameter using useParams() and displays full product info.
function ProductDetails({ onAddToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);

  const product = products.find((item) => item.id === Number(id));

  // Reset quantity whenever the user opens a different product
  useEffect(() => {
    setQuantity(1);
  }, [id]);

  // Conditional rendering if the product ID does not exist
  if (!product) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty-state">
            <h1 className="empty-state__title">Product not found</h1>
            <p className="empty-state__text">
              The product you&apos;re looking for may have been moved or doesn&apos;t exist.
            </p>
            <Link to="/products" className="btn btn--primary">
              Back to Products
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const savings =
    product.originalPrice && product.originalPrice > product.price
      ? (product.originalPrice - product.price).toFixed(2)
      : null;

  const relatedProducts = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 4);

  const handleBuyNow = () => {
    onAddToCart(product, quantity);
    navigate('/cart');
  };

  return (
    <section className="section">
      <div className="container">
        {/* Breadcrumb Navigation */}
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/products">Products</Link>
          <span>/</span>
          <Link to={`/products?category=${encodeURIComponent(product.category)}`}>
            {product.category}
          </Link>
          <span>/</span>
          <span className="breadcrumbs__current">{product.name}</span>
        </nav>

        {/* Main Detail Card */}
        <div className="product-detail">
          <div className="product-detail__media">
            <img
              src={product.image}
              alt={product.name}
              className="product-detail__image"
            />
            {product.badge && (
              <span
                className={`product-card__badge product-card__badge--${product.badge
                  .toLowerCase()
                  .replace(/\s+/g, '-')}`}
              >
                {product.badge}
              </span>
            )}
          </div>

          <div className="product-detail__info">
            <div className="product-detail__meta">
              <span className="product-detail__category">{product.category}</span>
              <span className="product-detail__stock">
                <CheckCircleIcon size={15} />
                In Stock ({product.stock} available)
              </span>
            </div>

            <h1 className="product-detail__title">{product.name}</h1>

            <StarRating rating={product.rating} reviewCount={product.reviews} size={17} />

            <div className="product-detail__pricing">
              <span className="product-detail__price">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <span className="product-detail__original">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
              {savings && <span className="product-detail__save">Save ${savings}</span>}
            </div>

            <p className="product-detail__desc">{product.description}</p>

            <ul className="product-detail__highlights">
              {product.highlights.map((point) => (
                <li key={point}>
                  <CheckCircleIcon size={16} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="product-detail__buy-row">
              <QuantityControl
                quantity={quantity}
                onDecrease={() => setQuantity((q) => Math.max(1, q - 1))}
                onIncrease={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                max={product.stock}
              />

              <button
                type="button"
                className="btn btn--primary btn--lg"
                onClick={() => onAddToCart(product, quantity)}
              >
                <CartIcon size={18} />
                <span>Add to Cart</span>
              </button>

              <button
                type="button"
                className="btn btn--dark btn--lg"
                onClick={handleBuyNow}
              >
                Buy Now
              </button>
            </div>

            <div className="product-detail__perks">
              <div className="product-detail__perk">
                <TruckIcon size={18} />
                <span>Free shipping over $75</span>
              </div>
              <div className="product-detail__perk">
                <RefreshIcon size={18} />
                <span>30-day easy returns</span>
              </div>
              <div className="product-detail__perk">
                <ShieldIcon size={18} />
                <span>Demo warranty included</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div style={{ marginTop: '4rem' }}>
            <div className="section__header">
              <div>
                <p className="section__eyebrow">More in {product.category}</p>
                <h2 className="section__title">You May Also Like</h2>
              </div>
            </div>
            <div className="products-grid">
              {relatedProducts.map((related) => (
                <ProductCard
                  key={related.id}
                  product={related}
                  onAddToCart={onAddToCart}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default ProductDetails;
