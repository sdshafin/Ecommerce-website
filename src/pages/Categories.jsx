import { Link } from 'react-router-dom';
import { ArrowRightIcon } from '../components/Icons.jsx';
import { categories, products } from '../data/products.js';

// Categories Page
// Displays all shopping departments with descriptions and product counts.
function Categories() {
  const getCategoryCount = (name) =>
    products.filter((product) => product.category === name).length;

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1 className="page-header__title">Shop by Category</h1>
          <p className="page-header__subtitle">
            Explore our six curated collections designed to make everyday shopping simple.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="categories-detail-grid">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={`/products?category=${encodeURIComponent(category.name)}`}
                className="category-detail-card"
              >
                <div className="category-detail-card__media">
                  <img src={category.image} alt={category.name} loading="lazy" />
                  <span className="category-detail-card__pill">
                    {getCategoryCount(category.name)} items
                  </span>
                </div>
                <div className="category-detail-card__body">
                  <h2 className="category-detail-card__title">{category.name}</h2>
                  <p className="category-detail-card__desc">{category.description}</p>
                  <span className="category-detail-card__cta">
                    <span>Explore {category.name}</span>
                    <ArrowRightIcon size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Categories;
