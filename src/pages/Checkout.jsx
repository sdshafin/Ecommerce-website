import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { InfoIcon, CartIcon, ShieldIcon } from '../components/Icons.jsx';

const FREE_SHIPPING_THRESHOLD = 75;
const SHIPPING_FEE = 8.99;
const TAX_RATE = 0.08;

// Checkout Page
// Collects customer shipping details, validates input, displays simulated payment options
// (NO real card/payment details are collected!), and places a simulated order.
function Checkout({ cart, currentUser, onPlaceOrder }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: currentUser?.name || '',
    email: currentUser?.email || '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    paymentMethod: 'Simulated Card Payment',
    notes: '',
  });
  const [errors, setErrors] = useState({});

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : SHIPPING_FEE;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + shipping + tax;
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Gracefully handle empty cart condition
  if (cart.length === 0) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty-state">
            <span className="empty-state__icon">
              <CartIcon size={30} />
            </span>
            <h1 className="empty-state__title">No items to check out</h1>
            <p className="empty-state__text">
              Add at least one product to your shopping cart before proceeding to checkout.
            </p>
            <Link to="/products" className="btn btn--primary btn--lg">
              Browse Products
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneDigits = formData.phone.replace(/\D/g, '');

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    if (!formData.email.trim() || !emailPattern.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      nextErrors.phone = 'Please enter a valid phone number (7–15 digits).';
    }

    if (!formData.address.trim() || formData.address.trim().length < 6) {
      nextErrors.address = 'Please enter your full street address.';
    }

    if (!formData.city.trim()) {
      nextErrors.city = 'Please enter your city.';
    }

    if (!formData.postalCode.trim() || formData.postalCode.trim().length < 4) {
      nextErrors.postalCode = 'Please enter a valid postal / ZIP code.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const order = {
      orderId: `SE-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      customer: {
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        address: `${formData.address.trim()}, ${formData.city.trim()} ${formData.postalCode.trim()}`,
        notes: formData.notes.trim(),
      },
      paymentMethod: formData.paymentMethod,
      items: cart,
      summary: { subtotal, shipping, tax, total, totalItems },
    };

    onPlaceOrder(order);
    navigate('/order-confirmation');
  };

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1 className="page-header__title">Checkout</h1>
          <p className="page-header__subtitle">
            Complete your customer details to place a simulated demo order.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="demo-notice" role="note">
            <InfoIcon size={18} />
            <span>
              <strong>Simulated Payment Notice:</strong> Payment is completely{' '}
              <strong>simulated</strong> for this frontend demo. We do{' '}
              <strong>not</strong> collect real credit card, bank, or payment
              information, and no real order will be charged or shipped.
            </span>
          </div>

          <form className="cart-layout" onSubmit={handleSubmit} noValidate>
            {/* Left Column: Customer Details & Simulated Payment */}
            <div>
              <div className="checkout-card">
                <h2 className="checkout-card__title">1. Customer &amp; Shipping Details</h2>

                <div className="form-grid">
                  <div className="form-grid--two">
                    <div className="form-group">
                      <label htmlFor="fullName" className="form-label">
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        className={`form-input ${errors.fullName ? 'has-error' : ''}`}
                        placeholder="Jordan Taylor"
                        value={formData.fullName}
                        onChange={handleChange}
                      />
                      {errors.fullName && (
                        <span className="form-error">{errors.fullName}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="email" className="form-label">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        className={`form-input ${errors.email ? 'has-error' : ''}`}
                        placeholder="jordan@example.com"
                        value={formData.email}
                        onChange={handleChange}
                      />
                      {errors.email && (
                        <span className="form-error">{errors.email}</span>
                      )}
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone" className="form-label">
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      className={`form-input ${errors.phone ? 'has-error' : ''}`}
                      placeholder="+1 (555) 234-5678"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                    {errors.phone && <span className="form-error">{errors.phone}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="address" className="form-label">
                      Street Address *
                    </label>
                    <input
                      id="address"
                      name="address"
                      type="text"
                      className={`form-input ${errors.address ? 'has-error' : ''}`}
                      placeholder="123 Main Street, Apt 4B"
                      value={formData.address}
                      onChange={handleChange}
                    />
                    {errors.address && (
                      <span className="form-error">{errors.address}</span>
                    )}
                  </div>

                  <div className="form-grid--two">
                    <div className="form-group">
                      <label htmlFor="city" className="form-label">
                        City *
                      </label>
                      <input
                        id="city"
                        name="city"
                        type="text"
                        className={`form-input ${errors.city ? 'has-error' : ''}`}
                        placeholder="San Francisco"
                        value={formData.city}
                        onChange={handleChange}
                      />
                      {errors.city && <span className="form-error">{errors.city}</span>}
                    </div>

                    <div className="form-group">
                      <label htmlFor="postalCode" className="form-label">
                        Postal / ZIP Code *
                      </label>
                      <input
                        id="postalCode"
                        name="postalCode"
                        type="text"
                        className={`form-input ${errors.postalCode ? 'has-error' : ''}`}
                        placeholder="94105"
                        value={formData.postalCode}
                        onChange={handleChange}
                      />
                      {errors.postalCode && (
                        <span className="form-error">{errors.postalCode}</span>
                      )}
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="notes" className="form-label">
                      Delivery Notes (Optional)
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={3}
                      className="form-textarea"
                      placeholder="Leave at front desk, call upon arrival, etc."
                      value={formData.notes}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>

              <div className="checkout-card">
                <h2 className="checkout-card__title">2. Simulated Payment Method</h2>
                <div className="payment-options">
                  {[
                    {
                      value: 'Simulated Card Payment',
                      desc: 'Demo confirmation only — no card number is requested.',
                    },
                    {
                      value: 'Simulated Cash on Delivery',
                      desc: 'Pretend pay-at-door option for testing checkout flow.',
                    },
                    {
                      value: 'Simulated Digital Wallet',
                      desc: 'Instant mock wallet approval with zero real charge.',
                    },
                  ].map((option) => (
                    <label
                      key={option.value}
                      className={`payment-option ${
                        formData.paymentMethod === option.value ? 'is-selected' : ''
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={option.value}
                        checked={formData.paymentMethod === option.value}
                        onChange={handleChange}
                      />
                      <div>
                        <div className="payment-option__title">{option.value}</div>
                        <div className="payment-option__desc">{option.desc}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Order Summary */}
            <aside className="summary-card" aria-label="Order summary">
              <h2 className="summary-card__title">Order Summary ({totalItems})</h2>

              <div className="summary-card__items">
                {cart.map((item) => (
                  <div key={item.id} className="summary-mini-item">
                    <img src={item.image} alt={item.name} />
                    <div className="summary-mini-item__info">
                      <div className="summary-mini-item__name">{item.name}</div>
                      <div className="summary-mini-item__qty">Qty: {item.quantity}</div>
                    </div>
                    <span className="summary-mini-item__price">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="summary-card__rows">
                <div className="summary-card__row">
                  <span>Subtotal</span>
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
                <span>Total (Simulated)</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <button type="submit" className="btn btn--primary btn--lg btn--full">
                <ShieldIcon size={18} />
                <span>Place Order</span>
              </button>

              <p
                style={{
                  fontSize: '0.78rem',
                  color: 'var(--color-muted)',
                  textAlign: 'center',
                  marginTop: '0.85rem',
                }}
              >
                No real charge will be made. Click Place Order to see your confirmation.
              </p>
            </aside>
          </form>
        </div>
      </section>
    </>
  );
}

export default Checkout;
