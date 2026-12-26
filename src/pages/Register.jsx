import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  InfoIcon,
  EyeIcon,
  EyeOffIcon,
  CheckCircleIcon,
  LogoMark,
} from '../components/Icons.jsx';

// Registration Page (Frontend Demo Only)
// Validates name, email, password, and password confirmation, then saves to localStorage.
function Register({ onRegister }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [registerError, setRegisterError] = useState('');

  const navigate = useNavigate();

  const validate = () => {
    const nextErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    } else if (name.trim().length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }

    if (!email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!password) {
      nextErrors.password = 'Please create a password.';
    } else if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters long.';
    }

    if (!confirmPassword) {
      nextErrors.confirmPassword = 'Please confirm your password.';
    } else if (confirmPassword !== password) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setRegisterError('');

    if (!validate()) return;

    const result = onRegister({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
    });

    if (!result.success) {
      setRegisterError(result.error);
      return;
    }

    navigate('/');
  };

  return (
    <section className="auth-section">
      <div className="container">
        <div className="auth-card">
          {/* Left Visual Panel */}
          <div className="auth-card__side">
            <div>
              <LogoMark size={38} />
              <h2>Join ShopEase today</h2>
              <p>
                Create a demo shopper profile in seconds and explore the full
                e-commerce flow from browsing to order confirmation.
              </p>
            </div>
            <ul className="auth-card__perks">
              <li>
                <CheckCircleIcon size={17} />
                <span>Fast, clean form validation with clear messages</span>
              </li>
              <li>
                <CheckCircleIcon size={17} />
                <span>Duplicate email detection built in</span>
              </li>
              <li>
                <CheckCircleIcon size={17} />
                <span>Stored locally inside your browser only</span>
              </li>
            </ul>
          </div>

          {/* Right Form Panel */}
          <div className="auth-card__body">
            <h1 className="auth-card__title">Create Account</h1>
            <p className="auth-card__subtitle">
              Fill in the details below to get started.
            </p>

            <div className="demo-notice">
              <InfoIcon size={18} />
              <span>
                <strong>Frontend Demo Notice:</strong> Accounts are saved only in
                browser <code>localStorage</code>. This is not real secure
                authentication — please use a mock password.
              </span>
            </div>

            {registerError && (
              <div className="form-alert" role="alert">
                {registerError}
              </div>
            )}

            <form className="form-grid" onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="reg-name" className="form-label">
                  Full Name
                </label>
                <input
                  id="reg-name"
                  type="text"
                  className={`form-input ${errors.name ? 'has-error' : ''}`}
                  placeholder="Alex Johnson"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                  }}
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="reg-email" className="form-label">
                  Email Address
                </label>
                <input
                  id="reg-email"
                  type="email"
                  className={`form-input ${errors.email ? 'has-error' : ''}`}
                  placeholder="alex@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                  }}
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="reg-password" className="form-label">
                  Password
                </label>
                <div className="password-field">
                  <input
                    id="reg-password"
                    type={showPassword ? 'text' : 'password'}
                    className={`form-input ${errors.password ? 'has-error' : ''}`}
                    placeholder="Minimum 6 characters"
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

              <div className="form-group">
                <label htmlFor="reg-confirm" className="form-label">
                  Confirm Password
                </label>
                <input
                  id="reg-confirm"
                  type={showPassword ? 'text' : 'password'}
                  className={`form-input ${errors.confirmPassword ? 'has-error' : ''}`}
                  placeholder="Re-enter your password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (errors.confirmPassword) {
                      setErrors((prev) => ({ ...prev, confirmPassword: '' }));
                    }
                  }}
                />
                {errors.confirmPassword && (
                  <span className="form-error">{errors.confirmPassword}</span>
                )}
              </div>

              <button type="submit" className="btn btn--primary btn--lg btn--full mt-md">
                Create Account
              </button>
            </form>

            <p className="auth-card__footer">
              Already have an account? <Link to="/login">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Register;
