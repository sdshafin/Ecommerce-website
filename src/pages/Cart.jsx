import { Link } from 'react-router-dom';
import QuantityControl from '../components/QuantityControl.jsx';
import { CartIcon, TrashIcon, ArrowRightIcon } from '../components/Icons.jsx';

const FREE_SHIPPING_THRESHOLD = 75;
const SHIPPING_FEE = 8.99;
const TAX_RATE = 0.08;

// Shopping Cart Page
// Handles empty cart state, quantity updates, item removal, and automatic price calculation.
function Cart({ cart, onUpdateQuantity, onRemoveItem, onClearCart }) {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : SHIPPING_FEE;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + shipping + tax;
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1 className="page-header__title">Shopping Cart</h1>
          <p className="page-header__subtitle">
            {totalItems > 0
              ? `You have ${totalItems} item${totalItems === 1 ? '' : 's'} in your cart.`
              : 'Your shopping cart is currently empty.'}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {cart.length === 0 ? (
            <div className="empty-state">
              <span className="empty-state__icon">
                <CartIcon size={30} />
              </span>
              <h2 className="empty-state__title">Your cart is empty</h2>
              <p className="empty-state__text">
                Looks like you haven&apos;t added anything yet. Browse our curated
                products to find something you&apos;ll love.
              </p>
              <Link to="/products" className="btn btn--primary btn--lg">
                <span>Start Shopping</span>
                <ArrowRightIcon size={18} />
              </Link>
            </div>
          ) : (
            <div className="cart-layout">
              {/* Cart Items List */}
              <div className="cart-items">
                {cart.map((item) => (
                  <article key={item.id} className="cart-item">
                    <Link to={`/products/${item.id}`} className="cart-item__image-wrap">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="cart-item__image"
                      />
                    </Link>

                    <div className="cart-item__info">
                      <span className="cart-item__category">{item.category}</span>
                      <Link to={`/products/${item.id}`} className="cart-item__title">
                        {item.name}
                      </Link>
                      <span className="cart-item__unit-price">
                        ${item.price.toFixed(2)} each
                      </span>

                      <div className="cart-item__actions-mobile">
                        <QuantityControl
                          quantity={item.quantity}
                          onDecrease={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          onIncrease={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        />
                      </div>
                    </div>

                    <div className="cart-item__right">
                      <span className="cart-item__subtotal">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                      <button
                        type="button"
                        className="btn btn--danger-ghost btn--sm"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.name} from cart`}
                      >
                        <TrashIcon size={16} />
                        <span>Remove</span>
                      </button>
                    </div>
                  </article>
                ))}

                <div className="cart-toolbar">
                  <Link to="/products" className="btn btn--outline btn--sm">
                    ← Continue Shopping
                  </Link>
                  <button
                    type="button"
                    className="btn btn--danger-ghost btn--sm"
                    onClick={onClearCart}
                  >
                    <TrashIcon size={15} />
                    <span>Clear Cart</span>
                  </button>
                </div>
              </div>

              {/* Order Summary Card */}
              <aside className="summary-card" aria-label="Order summary">
                <h2 className="summary-card__title">Order Summary</h2>

                {remainingForFreeShipping > 0 ? (
                  <p className="summary-card__shipping-note">
                    Add <strong>${remainingForFreeShipping.toFixed(2)}</strong> more to
                    unlock <strong>free shipping</strong>!
                  </p>
                ) : (
                  <p className="summary-card__shipping-note">
                    You unlocked <strong>free express shipping</strong>!
                  </p>
                )}

                <div className="summary-card__rows">
                  <div className="summary-card__row">
                    <span>Subtotal ({totalItems} items)</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="summary-card__row">
                    <span>Shipping</span>
                    <span className={shipping === 0 ? 'summary-card__row--free' : ''}>
                      {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="summary-card__row">
                    <span>Estimated Tax (8%)</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                </div>

                <div className="summary-card__total">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>

                <Link to="/checkout" className="btn btn--primary btn--lg btn--full">
                  <span>Proceed to Checkout</span>
                  <ArrowRightIcon size={18} />
                </Link>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default Cart;
