import { Link } from 'react-router-dom';
import { useAsync } from '../hooks/useAsync';
import { getCategories, getProducts } from '../services/api';
import CategoryCard from '../components/category/CategoryCard';
import ProductGrid from '../components/product/ProductGrid';
import Spinner from '../components/common/Spinner';
import ErrorMessage from '../components/common/ErrorMessage';

export default function HomePage() {
  const { data: categories, isLoading: categoriesLoading, error: categoriesError, refetch: refetchCategories } =
    useAsync(getCategories, []);
  const { data: products, isLoading: productsLoading, error: productsError, refetch: refetchProducts } = useAsync(
    () => getProducts({ sortBy: 'rating' }),
    []
  );

  const featured = products?.slice(0, 4) ?? [];

  function handleScrollToCategories(event) {
    event.preventDefault();
    document.getElementById('categories-section')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <div>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__content">
            <span className="hero__badge">Exquisite Craftsmanship</span>
            <h1>Timeless Elegance, Handcrafted For You</h1>
            <p>Discover our curated collection of ethical diamonds, solid gold bands, and brilliant gemstones.</p>
            <div className="hero__actions">
              <Link to="/category/rings" className="btn btn--primary">
                Shop Rings
              </Link>
              <a href="#categories-section" onClick={handleScrollToCategories} className="btn btn--secondary">
                Explore Categories
              </a>
            </div>
          </div>
          <div className="hero__visual">
            <div className="hero__visual-card">
              <img
                src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500&q=80"
                alt="Eternal Solitaire Diamond Ring"
                loading="eager"
              />
              <div className="hero__visual-info">
                <h3>Eternal Solitaire Diamond Ring</h3>
                <p>From $2,499.00</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="categories-section" className="container section">
        <h2 className="section__title">Shop by category</h2>
        {categoriesLoading && <Spinner />}
        {categoriesError && <ErrorMessage message="Couldn't load categories." onRetry={refetchCategories} />}
        {categories && (
          <div className="category-grid">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        )}
      </section>

      <section className="container section">
        <h2 className="section__title">Top rated products</h2>
        {productsLoading && <Spinner />}
        {productsError && <ErrorMessage message="Couldn't load products." onRetry={refetchProducts} />}
        {products && <ProductGrid products={featured} />}
      </section>
    </div>
  );
}
