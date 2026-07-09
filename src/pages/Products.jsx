import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Filter, ArrowRight } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Badge, Rating, SectionTitle } from '../components/ui/Badge';
import { products, productCategories } from '../data/products';
import { useAdmin } from '../hooks/useAdmin';

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const { adminProducts } = useAdmin();

  // Merge static products with published admin products
  const allProducts = [
    ...adminProducts.filter(p => p.status === 'published'),
    ...products
  ];

  let filtered = allProducts.filter(p => activeCategory === 'all' || p.category === activeCategory);

  if (sortBy === 'price-low') filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sortBy === 'price-high') filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sortBy === 'rating') filtered = [...filtered].sort((a, b) => b.rating - a.rating);

  return (
    <div>
      {/* Header */}
      <section className="relative pt-12 pb-10 bg-gradient-to-br from-primary-900 via-primary-800 to-gray-900 overflow-hidden">
        <div className="absolute top-[10%] right-[-5%] w-72 h-72 rounded-full bg-accent-500/10 blur-[60px]" />
        <div className="container relative z-10">
          <Badge colorClass="text-amber-400 bg-amber-400/15 border border-amber-400/20" className="mb-4">
            🎁 Launch Sale — Up to 50% Off!
          </Badge>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-3 tracking-tight">
            Digital Products
          </h1>
          <p className="text-lg text-white/60 max-w-xl leading-relaxed">
            Premium templates, courses, and guides to accelerate your financial mastery. Instant download after purchase.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="border-b border-[var(--border-color)] bg-[var(--bg-primary)] sticky top-[52px] z-40">
        <div className="container flex justify-between items-center px-4 py-3 flex-wrap gap-3">
          <div className="flex gap-1.5 overflow-x-auto scrollbar-none">
            {productCategories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                  activeCategory === cat.id
                    ? 'bg-primary-600 text-white shadow-md shadow-primary-500/20'
                    : 'bg-transparent text-[var(--text-secondary)] border border-[var(--border-color)] hover:border-primary-300 hover:text-primary-600'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <Filter size={14} className="text-[var(--text-tertiary)]" />
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="px-3 py-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] text-[var(--text-secondary)] text-[13px] cursor-pointer outline-none focus:border-primary-500"
            >
              <option value="popular">Most Popular</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(product => (
              <Link to={`/products/${product.slug}`} key={product.id} className="group">
                <Card className="h-full flex flex-col p-0 overflow-hidden">
                  {/* Image */}
                  <div className="relative h-48 bg-gradient-to-br from-primary-500/5 to-accent-500/5 flex items-center justify-center text-6xl overflow-hidden">
                    {product.thumbnail ? (
                      <img src={product.thumbnail} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    ) : (
                      <span className="transition-transform duration-300 group-hover:scale-110">{product.emoji}</span>
                    )}
                    {product.badge && (
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-bold bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm shadow-sm" style={{ color: product.badgeColor }}>
                        {product.badge}
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-5 flex flex-col flex-1">
                    <span className="text-xs font-semibold text-[var(--text-tertiary)] uppercase tracking-wider mb-2">
                      {product.category}
                    </span>
                    <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2 group-hover:text-primary-600 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4 flex-1 line-clamp-2">
                      {product.shortDesc}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t border-[var(--border-color)]">
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-extrabold font-heading text-primary-600">
                          ${product.price}
                        </span>
                        {product.originalPrice > product.price && (
                          <span className="text-sm text-[var(--text-tertiary)] line-through">
                            ${product.originalPrice}
                          </span>
                        )}
                      </div>
                      <Rating value={product.rating} count={product.reviewCount} size={12} />
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="section-alt">
        <div className="container text-center">
          <SectionTitle
            title="Why Buy From Us?"
            subtitle="Trusted by thousands of professionals worldwide."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { emoji: '⚡', title: 'Instant Delivery', desc: 'Download immediately after purchase. No waiting.' },
              { emoji: '🔄', title: '30-Day Guarantee', desc: 'Not satisfied? Full refund within 30 days, no questions asked.' },
              { emoji: '🔒', title: 'Secure Checkout', desc: 'Powered by Stripe. Your payment data is encrypted and secure.' },
            ].map((item, i) => (
              <Card key={i} className="text-center group">
                <div className="text-5xl mb-4 transition-transform duration-300 group-hover:scale-110">{item.emoji}</div>
                <h3 className="text-[17px] font-bold mb-2 text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.desc}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
