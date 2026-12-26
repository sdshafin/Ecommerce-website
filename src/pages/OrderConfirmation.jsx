import { Link } from 'react-router-dom';
import { CheckCircleIcon, InfoIcon, ArrowRightIcon } from '../components/Icons.jsx';

// Order Confirmation Page
// Displays the most recently placed simulated order stored in state/localStorage.
function OrderConfirmation({ lastOrder }) {
  if (!lastOrder) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty-state">
            <h1 className="empty-state__title">No recent order found</h1>
            <p className="empty-state__text">
              Place a demo order from checkout to view your confirmation summary here.
            </p>
            <Link to="/products" className="btn btn--primary btn--lg">
              Start Shopping
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container">
        <div className="confirm-card">
          <span className="confirm-card__icon">
            <CheckCircleIcon size={36} />
          </span>

          <h1 className="confirm-card__title">Order Confirmed!</h1>
          <p className="confirm-card__subtitle">
            Thank you, <strong>{lastOrder.customer.fullName}</strong>! Your simulated
            ShopEase order has been placed successfully.
          </p>

          <div className="demo-notice" style={{ textAlign: 'left' }}>
            <InfoIcon size={18} />
            <span>
              <strong>Demo Confirmation:</strong> This order and payment are simulated
              for demonstration purposes only. No money was charged and no items will
              be shipped.
            </span>
          </div>

          <div className="confirm-meta">
            <div>
              <div className="confirm-meta__label">Order ID</div>
              <div className="confirm-meta__value">{lastOrder.orderId}</div>
            </div>
            <div>
              <div className="confirm-meta__label">Date</div>
              <div className="confirm-meta__value">{lastOrder.date}</div>
            </div>
            <div>
              <div className="confirm-meta__label">Payment (Simulated)</div>
              <div className="confirm-meta__value">{lastOrder.paymentMethod}</div>
            </div>
            <div>
              <div className="confirm-meta__label">Total</div>
              <div className="confirm-meta__value">
                ${lastOrder.summary.total.toFixed(2)}
              </div>
            </div>
          </div>

          <div className="confirm-items">
            <h3>Shipping To</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-ink-secondary)', marginBottom: '1rem' }}>
              {lastOrder.customer.fullName} · {lastOrder.customer.phone}
              <br />
              {lastOrder.customer.address}
              <br />
              {lastOrder.customer.email}
            </p>

            <h3>Items Ordered ({lastOrder.summary.totalItems})</h3>
            <div className="summary-card__items" style={{ maxHeight: 'none', marginBottom: '1rem' }}>
              {lastOrder.items.map((item) => (
                <div key={item.id} className="summary-mini-item">
                  <img src={item.image} alt={item.name} />
                  <div className="summary-mini-item__info">
                    <div className="summary-mini-item__name">{item.name}</div>
                    <div className="summary-mini-item__qty">
                      Qty: {item.quantity} × ${item.price.toFixed(2)}
                    </div>
                  </div>
                  <span className="summary-mini-item__price">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="summary-card__rows" style={{ marginBottom: 0, paddingTop: '0.75rem', borderTop: '1px solid var(--color-border)' }}>
              <div className="summary-card__row">
                <span>Subtotal</span>
                <span>${lastOrder.summary.subtotal.toFixed(2)}</span>
              </div>
              <div className="summary-card__row">
                <span>Shipping</span>
                <span>
                  {lastOrder.summary.shipping === 0
                    ? 'FREE'
                    : `$${lastOrder.summary.shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="summary-card__row">
                <span>Tax (8%)</span>
                <span>${lastOrder.summary.tax.toFixed(2)}</span>
              </div>
              <div className="summary-card__row" style={{ fontWeight: 800, color: 'var(--color-ink)', fontSize: '1.05rem', marginTop: '0.2rem' }}>
                <span>Total (Simulated)</span>
                <span>${lastOrder.summary.total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="confirm-actions">
            <Link to="/" className="btn btn--outline btn--lg">
              Back to Home
            </Link>
            <Link to="/products" className="btn btn--primary btn--lg">
              <span>Continue Shopping</span>
              <ArrowRightIcon size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default OrderConfirmation;
