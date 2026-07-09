import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Shield, Clock, Calculator, TrendingUp, Star, ChevronRight, Users, BarChart3 } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { Badge, Rating, SectionTitle } from '../components/ui/Badge';
import { getFeaturedCalculators } from '../data/calculators';
import { blogPosts } from '../data/blogPosts';
import { products } from '../data/products';

function AnimatedCounter({ end, duration = 2000, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && !started.current) {
        started.current = true;
        const startTime = Date.now();
        const animate = () => {
          const elapsed = Date.now() - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.floor(eased * end));
          if (progress < 1) requestAnimationFrame(animate);
        };
        animate();
      }
    }, { threshold: 0.5 });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

const iconMap = {
  Banknote: '💰', Home: '🏠', TrendingUp: '📈', PiggyBank: '🐷',
  CreditCard: '💳', ArrowRightLeft: '🔄', Scale: '⚖️', Activity: '🔥',
  Cake: '🎂', Target: '🎯', BarChart3: '📊', BadgeDollarSign: '💵',
  Ruler: '📏', Percent: '%', DollarSign: '💲',
};

export default function Home() {
  const featured = getFeaturedCalculators();
  const recentPosts = blogPosts.slice(0, 3);
  const featuredProducts = products.slice(0, 3);

  return (
    <div>
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gray-950 text-white">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900 via-primary-800 to-gray-900 z-0">
          {/* Decorative orbs */}
          <div className="absolute top-[10%] right-[10%] w-[400px] h-[400px] rounded-full bg-indigo-500/15 blur-[60px] animate-float mix-blend-screen" />
          <div className="absolute bottom-[20%] left-[5%] w-[300px] h-[300px] rounded-full bg-amber-500/15 blur-[50px] animate-float-reverse mix-blend-screen" />
          
          {/* Grid pattern */}
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }} />
        </div>

        <div className="container relative z-10 pt-20 pb-16">
          <div className="max-w-3xl animate-fade-in-up">
            <Badge colorClass="text-amber-400 bg-amber-400/15 border border-amber-400/20" className="mb-6">
              <Zap size={14} className="mr-1.5" /> 15+ Free Professional Calculators
            </Badge>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] mb-6 tracking-tight text-white">
              Calculate Smarter.{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-400 via-purple-400 to-amber-400 animate-gradient-x block sm:inline">
                Decide Better.
              </span>
            </h1>

            <p className="text-xl text-gray-300 leading-relaxed mb-10 max-w-2xl font-light">
              Professional-grade financial, health, and business calculators — beautifully designed, 
              instantly accurate, and completely free.
            </p>

            <div className="flex flex-wrap gap-4 items-center">
              <Link to="/calculators">
                <Button size="xl" iconRight={ArrowRight} className="shadow-primary-500/25">
                  Explore Calculators
                </Button>
              </Link>
              <Link to="/products">
                <Button variant="secondary" size="xl" className="bg-white/10 hover:bg-white/20 text-white border-white/20 backdrop-blur-md">
                  View Products
                </Button>
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex items-center gap-8 mt-12 flex-wrap text-gray-400">
              {[
                { icon: Users, label: '50K+ Users' },
                { icon: Calculator, label: '15 Calculators' },
                { icon: Star, label: '4.8/5 Rating' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <item.icon size={18} className="text-gray-500" />
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURED CALCULATORS ===== */}
      <section className="section bg-[var(--bg-primary)]">
        <div className="container">
          <SectionTitle
            title="Popular Calculators"
            subtitle="Professional tools trusted by thousands. Fast, accurate, and beautifully simple."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((calc) => (
              <Link to={`/calculators/${calc.slug}`} key={calc.id}>
                <Card className="h-full">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl shrink-0 bg-primary-500/10 dark:bg-primary-500/20 shadow-inner">
                      {iconMap[calc.icon] || '🔢'}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold mb-1 text-[var(--text-primary)]">
                        {calc.name}
                      </h3>
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-3">
                        {calc.shortDesc}
                      </p>
                      <div className="flex items-center justify-between">
                        <Rating value={calc.rating} size={12} />
                        <span className="text-xs font-medium text-[var(--text-tertiary)] bg-[var(--bg-tertiary)] px-2 py-0.5 rounded-full">
                          {(calc.usageCount / 1000).toFixed(0)}K uses
                        </span>
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/calculators">
              <Button variant="outline" size="lg" iconRight={ChevronRight}>
                View All 15 Calculators
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== TRUST / STATS ===== */}
      <section className="section-alt relative">
        <div className="container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { value: 50000, suffix: '+', label: 'Active Users', icon: Users },
              { value: 2500000, suffix: '+', label: 'Calculations Done', icon: Calculator },
              { value: 15, suffix: '', label: 'Free Calculators', icon: BarChart3 },
              { value: 48, suffix: '/5', label: 'Average Rating', icon: Star },
            ].map((stat, i) => (
              <div key={i} className="p-6 rounded-2xl bg-[var(--bg-card)] shadow-sm border border-[var(--border-color)]">
                <stat.icon size={32} className="mx-auto mb-4 text-primary-500" />
                <div className="text-3xl md:text-4xl font-black font-heading text-[var(--text-primary)] mb-2">
                  <AnimatedCounter end={stat.value === 48 ? 4.8 : stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-[var(--text-secondary)] text-sm font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="section bg-[var(--bg-primary)]">
        <div className="container">
          <SectionTitle
            title="Why Choose Calcuto?"
            subtitle="Built for professionals, loved by everyone."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: 'Instant Results', desc: 'Real-time calculations as you type. No waiting, no page reloads — just instant answers.', color: 'text-amber-500 bg-amber-500/10' },
              { icon: Shield, title: '100% Accurate', desc: 'Industry-standard formulas verified by financial experts. Trust the numbers.', color: 'text-emerald-500 bg-emerald-500/10' },
              { icon: Clock, title: 'Always Free', desc: 'No sign-ups, no paywalls, no limits. All 15 calculators free forever.', color: 'text-blue-500 bg-blue-500/10' },
            ].map((feature, i) => (
              <Card key={i} className="text-center group">
                <div className={`w-16 h-16 rounded-2xl mx-auto flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${feature.color}`}>
                  <feature.icon size={28} />
                </div>
                <h3 className="text-xl font-bold mb-3 text-[var(--text-primary)]">
                  {feature.title}
                </h3>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  {feature.desc}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ===== BLOG PREVIEW ===== */}
      <section className="section-alt">
        <div className="container">
          <SectionTitle
            title="Latest from Our Blog"
            subtitle="Tips, guides, and insights to help you make better financial decisions."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recentPosts.map(post => (
              <Link to={`/blog/${post.slug}`} key={post.id}>
                <Card className="h-full flex flex-col p-0 overflow-hidden group">
                  <div className="h-48 bg-gradient-to-br from-primary-600/20 to-purple-600/20 flex items-center justify-center text-5xl transition-transform duration-500 group-hover:scale-105">
                    📝
                  </div>
                  <div className="p-6 flex flex-col flex-1 relative bg-[var(--bg-card)]">
                    <Badge colorClass="text-primary-600 bg-primary-600/10 self-start mb-3">
                      {post.category}
                    </Badge>
                    <h3 className="text-xl font-bold mb-2 text-[var(--text-primary)] group-hover:text-primary-600 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6 flex-1 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-[var(--text-tertiary)] font-medium pt-4 border-t border-[var(--border-color)] mt-auto">
                      <span>{post.readTime} min read</span>
                      <span>{new Date(post.publishDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/blog">
              <Button variant="outline" size="lg" iconRight={ChevronRight}>
                Read All Posts
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== PRODUCTS PREVIEW ===== */}
      <section className="section bg-[var(--bg-primary)]">
        <div className="container">
          <SectionTitle
            title="Premium Digital Products"
            subtitle="Templates, courses, and guides to accelerate your financial mastery."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map(product => (
              <Link to={`/products/${product.slug}`} key={product.id}>
                <Card className="h-full flex flex-col p-0 overflow-hidden group">
                  <div className="h-44 bg-gradient-to-br from-accent-500/10 to-primary-600/10 flex items-center justify-center text-6xl relative transition-transform duration-500 group-hover:scale-105">
                    {product.emoji}
                    {product.badge && (
                      <Badge colorClass={`text-${product.badgeColor.replace('var(--','').replace(')','')} bg-${product.badgeColor.replace('var(--','').replace(')','')}/10`} className="absolute top-4 right-4 backdrop-blur-md">
                        {product.badge}
                      </Badge>
                    )}
                  </div>
                  <div className="p-6 flex flex-col flex-1 relative bg-[var(--bg-card)]">
                    <h3 className="text-xl font-bold mb-2 text-[var(--text-primary)] group-hover:text-accent-600 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6 flex-1">
                      {product.shortDesc}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-[var(--border-color)] mt-auto">
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl font-extrabold text-primary-600">
                          ${product.price}
                        </span>
                        {product.originalPrice > product.price && (
                          <span className="text-sm text-[var(--text-tertiary)] line-through">
                            ${product.originalPrice}
                          </span>
                        )}
                      </div>
                      <Rating value={product.rating} size={14} />
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/products">
              <Button variant="accent" size="lg" iconRight={ChevronRight}>
                Browse All Products
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="relative py-24 bg-gradient-to-br from-primary-800 to-gray-900 overflow-hidden text-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary-500/20 blur-[80px] pointer-events-none" />
        
        <div className="container relative z-10">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Ready to Calculate Smarter?
          </h2>
          <p className="text-xl text-primary-100 mb-10 max-w-xl mx-auto font-light">
            Join thousands of professionals who trust Calcuto for accurate, instant calculations.
          </p>
          <Link to="/calculators">
            <Button size="xl" className="bg-white text-primary-900 hover:bg-gray-100 hover:text-primary-800 shadow-xl shadow-black/20">
              Try Free Calculators Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
