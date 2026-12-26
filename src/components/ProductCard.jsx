import { useState } from 'react';
import { Link } from 'react-router-dom';
import StarRating from './StarRating.jsx';
import { CartIcon, CheckCircleIcon } from './Icons.jsx';

// Reusable ProductCard component
// Props:
// - product (object): product details (id, name, price, originalPrice, rating, image, etc.)
// - onAddToCart (function): callback to add the product to cart
function ProductCard({ product, onAddToCart }) {
  const [justAdded, setJustAdded] = useState(false);

  const discount =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : null;

  const handleAddClick = (e) => {
    e.preventDefault();
    onAddToCart(product, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-card__image-wrap">
        <img
          src={product.image}
          alt={product.name}
          className="product-card__image"
          loading="lazy"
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
        {discount && <span className="product-card__discount">-{discount}%</span>}
      </Link>

      <div className="product-card__body">
        <span className="product-card__category">{product.category}</span>

        <Link to={`/products/${product.id}`} className="product-card__title">
          {product.name}
        </Link>

        <StarRating rating={product.rating} reviewCount={product.reviews} />

        <div className="product-card__footer">
          <div className="product-card__pricing">
            <span className="product-card__price">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="product-card__original">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          <button
            type="button"
            className={`btn btn--sm product-card__add-btn ${
              justAdded ? 'is-added' : 'btn--primary'
            }`}
            onClick={handleAddClick}
            aria-label={`Add ${product.name} to cart`}
          >
            {justAdded ? (
              <>
                <CheckCircleIcon size={15} />
                <span>Added</span>
              </>
            ) : (
              <>
                <CartIcon size={15} />
                <span>Add</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
