import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import Card from '../components/ui/Card';
import { Badge, Rating, SectionTitle } from '../components/ui/Badge';
import { calculators, categories, getCalculatorsByCategory } from '../data/calculators';

const iconMap = {
  Banknote: '💰', Home: '🏠', TrendingUp: '📈', PiggyBank: '🐷',
  CreditCard: '💳', ArrowRightLeft: '🔄', Scale: '⚖️', Activity: '🔥',
  Cake: '🎂', Target: '🎯', BarChart3: '📊', BadgeDollarSign: '💵',
  Ruler: '📏', Percent: '%',
};

export default function Calculators() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = getCalculatorsByCategory(activeCategory)
    .filter(c =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.shortDesc.toLowerCase().includes(searchQuery.toLowerCase())
    );

  return (
    <div>
      {/* Header */}
      <section className="relative pt-12 pb-10 bg-gradient-to-br from-primary-900 via-primary-800 to-gray-900 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }} />
        <div className="container relative z-10">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-3 tracking-tight">
            All Calculators
          </h1>
          <p className="text-lg text-white/60 mb-8 max-w-xl leading-relaxed">
            15 professional-grade calculators for finance, health, business, and everyday use.
          </p>

          {/* Search */}
          <div className="flex items-center bg-white/10 backdrop-blur-md border border-white/20 rounded-xl px-4 max-w-md">
            <Search size={20} className="text-white/40 shrink-0" />
            <input
              type="text"
              placeholder="Search calculators..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="flex-1 px-3 py-3 bg-transparent border-none outline-none text-white text-base placeholder:text-white/40"
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="border-b border-[var(--border-color)] bg-[var(--bg-primary)] sticky top-[52px] z-40">
        <div className="container flex gap-1.5 px-4 py-3 overflow-x-auto scrollbar-none">
          {categories.map(cat => (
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
      </section>

      {/* Grid */}
      <section className="section">
        <div className="container">
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-xl text-[var(--text-secondary)]">
                No calculators found. Try a different search or category.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map(calc => (
                <Link to={`/calculators/${calc.slug}`} key={calc.id} className="group">
                  <Card className="h-full flex flex-col">
                    <div className="flex items-start gap-4 flex-1">
                      <div
                        className="w-14 h-14 rounded-xl flex items-center justify-center text-[1.75rem] shrink-0 shadow-inner"
                        style={{ background: `${calc.color}12` }}
                      >
                        {iconMap[calc.icon] || '🔢'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <Badge colorClass={`bg-[${calc.color}]/10`} className="mb-2">
                          {calc.category}
                        </Badge>
                        <h3 className="text-[17px] font-bold mb-1 text-[var(--text-primary)] group-hover:text-primary-600 transition-colors">
                          {calc.name}
                        </h3>
                        <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">
                          {calc.shortDesc}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-[var(--border-color)]">
                      <Rating value={calc.rating} size={12} />
                      <span className="text-xs text-primary-600 font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                        Use Calculator <ArrowRight size={12} />
                      </span>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
