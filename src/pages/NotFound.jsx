import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="section">
      <div className="container">
        <div className="empty-state">
          <h1 className="empty-state__title">404 — Page Not Found</h1>
          <p className="empty-state__text">
            Oops! The page you are looking for doesn&apos;t exist.
          </p>
          <Link to="/" className="btn btn--primary btn--lg">
            Return Home
          </Link>
        </div>
      </div>
    </section>
  );
}

export default NotFound;
