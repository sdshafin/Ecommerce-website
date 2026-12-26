import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  InfoIcon,
  EyeIcon,
  EyeOffIcon,
  CheckCircleIcon,
  LogoMark,
} from '../components/Icons.jsx';

// Login Page (Frontend Demo Only)
// Validates email and password and checks accounts stored in localStorage.
function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState('');

  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/';

  const validate = () => {
    const nextErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address (e.g. name@example.com).';
    }

    if (!password) {
      nextErrors.password = 'Please enter your password.';
    } else if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters long.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleFillDemo = () => {
    setEmail('demo@shopease.com');
    setPassword('shopease123');
    setErrors({});
    setAuthError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setAuthError('');

    if (!validate()) return;

    const result = onLogin(email.trim().toLowerCase(), password);
    if (!result.success) {
      setAuthError(result.error);
      return;
    }

    navigate(redirectTo);
  };

  return (
    <section className="auth-section">
      <div className="container">
        <div className="auth-card">
          {/* Left Visual / Brand Panel */}
          <div className="auth-card__side">
            <div>
              <LogoMark size={38} />
              <h2>Welcome back to ShopEase</h2>
              <p>
                Sign in to enjoy a smoother demo shopping experience with saved
                cart items and quick checkout.
              </p>
            </div>
            <ul className="auth-card__perks">
              <li>
                <CheckCircleIcon size={17} />
                <span>Cart stays saved automatically in localStorage</span>
              </li>
              <li>
                <CheckCircleIcon size={17} />
                <span>Pre-filled customer name &amp; email at checkout</span>
              </li>
              <li>
                <CheckCircleIcon size={17} />
                <span>Zero backend required — 100% browser demo</span>
              </li>
            </ul>
          </div>

          {/* Right Form Panel */}
          <div className="auth-card__body">
            <h1 className="auth-card__title">Sign In</h1>
            <p className="auth-card__subtitle">
              Enter your email and password to continue.
            </p>

            <div className="demo-notice">
              <InfoIcon size={18} />
              <span>
                <strong>Frontend Demo Notice:</strong> This login uses browser{' '}
                <code>localStorage</code> for demonstration only and is{' '}
                <strong>not</strong> real secure authentication. Do not enter a
                real password you use elsewhere.
              </span>
            </div>

            <div className="demo-creds">
              <span>
                Demo account: <strong>demo@shopease.com</strong> /{' '}
                <strong>shopease123</strong>
              </span>
              <button
                type="button"
                className="btn btn--outline btn--sm"
                onClick={handleFillDemo}
              >
                Auto-fill
              </button>
            </div>

            {authError && (
              <div className="form-alert" role="alert">
                {authError}
              </div>
            )}

            <form className="form-grid" onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="login-email" className="form-label">
                  Email Address
                </label>
                <input
                  id="login-email"
                  type="email"
                  className={`form-input ${errors.email ? 'has-error' : ''}`}
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                  }}
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="login-password" className="form-label">
                  Password
                </label>
                <div className="password-field">
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    className={`form-input ${errors.password ? 'has-error' : ''}`}
                    placeholder="Enter at least 6 characters"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password) {
                        setErrors((prev) => ({ ...prev, password: '' }));
                      }
                    }}
                  />
                  <button
                    type="button"
                    className="password-field__toggle"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
                  </button>
                </div>
                {errors.password && <span className="form-error">{errors.password}</span>}
              </div>

              <button type="submit" className="btn btn--primary btn--lg btn--full mt-md">
                Sign In
              </button>
            </form>

            <p className="auth-card__footer">
              Don&apos;t have an account? <Link to="/register">Create one</Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Login;
