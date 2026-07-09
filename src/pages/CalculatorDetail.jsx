import { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Share2, Copy, ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import { Badge, Rating, SectionTitle } from '../components/ui/Badge';
import { getCalculatorBySlug, calculators } from '../data/calculators';
import { calculatorFunctions, currencyList, getUnitsForCategory } from '../calculators/index';

const iconMap = {
  Banknote: '💰', Home: '🏠', TrendingUp: '📈', PiggyBank: '🐷',
  CreditCard: '💳', ArrowRightLeft: '🔄', Scale: '⚖️', Activity: '🔥',
  Cake: '🎂', Target: '🎯', BarChart3: '📊', BadgeDollarSign: '💵',
  Ruler: '📏', Percent: '%',
};

function DonutChart({ principal, interest }) {
  const total = principal + interest;
  const pPercent = (principal / total) * 100;
  const iPercent = (interest / total) * 100;
  const circumference = 2 * Math.PI * 40;
  const pDash = (pPercent / 100) * circumference;
  const iDash = (iPercent / 100) * circumference;

  return (
    <div className="text-center">
      <svg width="160" height="160" viewBox="0 0 100 100" className="-rotate-90 mx-auto">
        <circle cx="50" cy="50" r="40" fill="none" className="stroke-primary-200 dark:stroke-primary-900/50" strokeWidth="12" opacity="0.3" />
        <circle cx="50" cy="50" r="40" fill="none" className="stroke-primary-600 dark:stroke-primary-500 transition-all duration-1000 ease-out" strokeWidth="12"
          strokeDasharray={`${pDash} ${circumference}`} strokeLinecap="round" />
        <circle cx="50" cy="50" r="40" fill="none" className="stroke-accent-500 transition-all duration-1000 ease-out" strokeWidth="12"
          strokeDasharray={`${iDash} ${circumference}`}
          strokeDashoffset={`${-pDash}`} strokeLinecap="round" />
      </svg>
      <div className="flex justify-center gap-6 mt-4">
        <div className="flex items-center gap-2 text-[13px]">
          <div className="w-2.5 h-2.5 rounded-full bg-primary-600 dark:bg-primary-500" />
          <span className="text-[var(--text-secondary)] font-medium">Principal ({pPercent.toFixed(0)}%)</span>
        </div>
        <div className="flex items-center gap-2 text-[13px]">
          <div className="w-2.5 h-2.5 rounded-full bg-accent-500" />
          <span className="text-[var(--text-secondary)] font-medium">Interest ({iPercent.toFixed(0)}%)</span>
        </div>
      </div>
    </div>
  );
}

export default function CalculatorDetail() {
  const { slug } = useParams();
  const calc = getCalculatorBySlug(slug);
  const [values, setValues] = useState({});
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (calc) {
      const defaults = {};
      calc.inputs.forEach(input => {
        if (input.type === 'select' && input.options?.length) {
          defaults[input.name] = input.options[0].value;
        } else {
          defaults[input.name] = '';
        }
      });
      setValues(defaults);
    }
  }, [slug]);

  // Dynamic options for currency and unit converters
  const getInputOptions = (input) => {
    if (calc?.id === 'currency-converter' && (input.name === 'fromCurrency' || input.name === 'toCurrency')) {
      return currencyList;
    }
    if (calc?.id === 'unit-converter' && (input.name === 'fromUnit' || input.name === 'toUnit')) {
      return getUnitsForCategory(values.unitCategory || 'length');
    }
    return input.options;
  };

  // Set default currency values
  useEffect(() => {
    if (calc?.id === 'currency-converter' && !values.fromCurrency) {
      setValues(v => ({ ...v, fromCurrency: 'USD', toCurrency: 'EUR' }));
    }
    if (calc?.id === 'unit-converter' && !values.fromUnit) {
      const units = getUnitsForCategory(values.unitCategory || 'length');
      if (units.length >= 2) {
        setValues(v => ({ ...v, fromUnit: units[0].value, toUnit: units[1].value }));
      }
    }
  }, [calc, values.unitCategory]);

  const handleChange = (name, value) => {
    setValues(prev => {
      const next = { ...prev, [name]: value };
      // Reset units when category changes
      if (name === 'unitCategory' && calc?.id === 'unit-converter') {
        const units = getUnitsForCategory(value);
        if (units.length >= 2) {
          next.fromUnit = units[0].value;
          next.toUnit = units[1].value;
        }
      }
      return next;
    });
  };

  const result = useMemo(() => {
    if (!calc) return null;
    const fn = calculatorFunctions[calc.id];
    if (!fn) return null;
    try {
      return fn(values);
    } catch {
      return null;
    }
  }, [calc, values]);

  const handleCopyResults = () => {
    if (!result) return;
    const text = result.results.map(r => `${r.label}: ${r.value}`).join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const relatedCalcs = calc?.relatedCalculators
    ?.map(id => calculators.find(c => c.id === id))
    .filter(Boolean)
    .slice(0, 3) || [];

  if (!calc) {
    return (
      <div className="container section text-center">
        <h1 className="text-2xl font-bold mb-4">Calculator not found</h1>
        <Link to="/calculators">
          <Button>Back to Calculators</Button>
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <section className="relative pt-12 pb-10 bg-gradient-to-br from-primary-900 via-primary-800 to-gray-900 overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent-500/10 rounded-full blur-[60px]" />
        <div className="container relative z-10">
          <Link to="/calculators" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-6 transition-colors font-medium">
            <ArrowLeft size={16} /> All Calculators
          </Link>

          <div className="flex items-center gap-4 mb-3">
            <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center text-3xl shrink-0 shadow-inner">
              {iconMap[calc.icon] || '🔢'}
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight leading-none mb-2">
                {calc.name}
              </h1>
              <div className="flex items-center gap-4 mt-1">
                <Rating value={calc.rating} size={14} />
                <span className="text-white/50 text-[13px] font-medium">
                  {(calc.usageCount / 1000).toFixed(0)}K+ calculations
                </span>
              </div>
            </div>
          </div>
          <p className="text-white/70 text-base max-w-2xl mt-4 leading-relaxed">
            {calc.description}
          </p>
        </div>
      </section>

      {/* Calculator + Results */}
      <section className="section pt-10">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Input Panel */}
            <Card hover={false} padding="p-6 md:p-8" className="border-2 border-[var(--border-color)]">
              <h2 className="text-xl font-bold mb-6 text-[var(--text-primary)]">
                Enter Values
              </h2>
              <div className="flex flex-col gap-5">
                {calc.inputs.map(input => {
                  const options = getInputOptions(input);
                  return (
                    <Input
                      key={input.name}
                      name={input.name}
                      label={input.label}
                      type={input.type}
                      value={values[input.name] || ''}
                      onChange={handleChange}
                      placeholder={input.placeholder}
                      prefix={input.prefix}
                      suffix={input.suffix}
                      min={input.min}
                      max={input.max}
                      step={input.step}
                      options={options}
                    />
                  );
                })}
              </div>
            </Card>

            {/* Results Panel */}
            <div className="sticky top-24">
              <Card hover={false} padding="p-6 md:p-8" className={`border-2 transition-colors duration-300 ${
                result ? 'border-primary-500 bg-primary-50/50 dark:bg-primary-900/10' : 'border-[var(--border-color)] bg-[var(--bg-secondary)]'
              }`}>
                <h2 className="text-xl font-bold mb-6 text-[var(--text-primary)]">
                  Results
                </h2>

                {result ? (
                  <div className="animate-fade-in-up">
                    <div className="flex flex-col gap-3">
                      {result.results.map((r, i) => (
                        <div key={i} className={`flex justify-between items-center ${
                          r.highlight
                            ? 'p-4 rounded-xl bg-gradient-to-r from-primary-600/10 to-purple-600/10 border border-primary-500/20'
                            : 'py-3 border-b border-[var(--border-color)] last:border-0'
                        }`}>
                          <span className={`${
                            r.highlight ? 'text-[15px] font-semibold text-[var(--text-primary)]' : 'text-sm font-medium text-[var(--text-secondary)]'
                          }`}>
                            {r.label}
                          </span>
                          <span className={`font-heading ${
                            r.highlight ? 'text-2xl font-black text-primary-600 dark:text-primary-500' : 'text-base font-bold text-[var(--text-primary)]'
                          }`} style={r.color ? { color: r.color } : {}}>
                            {r.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Chart */}
                    {result.chart && result.chart.principal > 0 && (
                      <div className="mt-8 pt-6 border-t border-[var(--border-color)]">
                        <DonutChart principal={result.chart.principal} interest={result.chart.interest} />
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex flex-wrap gap-3 mt-8">
                      <Button
                        variant="secondary"
                        size="sm"
                        icon={copied ? CheckCircle2 : Copy}
                        onClick={handleCopyResults}
                        className={copied ? 'bg-emerald-50 text-emerald-600 border-emerald-200 hover:bg-emerald-100 dark:bg-emerald-500/20 dark:text-emerald-400' : ''}
                      >
                        {copied ? 'Copied!' : 'Copy Results'}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        icon={Share2}
                        onClick={() => {
                          if (navigator.share) {
                            navigator.share({
                              title: calc.name,
                              text: result.results.map(r => `${r.label}: ${r.value}`).join(', '),
                              url: window.location.href,
                            });
                          }
                        }}
                      >
                        Share
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12 text-[var(--text-tertiary)]">
                    <div className="text-5xl mb-4 opacity-50">🔢</div>
                    <p className="text-[15px] font-medium">
                      Enter values to see your results
                    </p>
                  </div>
                )}
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* How To Use */}
      <section className="section-alt">
        <div className="container max-w-3xl">
          <SectionTitle title="How to Use" center={false} />
          <Card hover={false} className="p-6 md:p-8 text-[15px] leading-relaxed text-[var(--text-secondary)]">
            {calc.howTo}
          </Card>
        </div>
      </section>

      {/* Tips */}
      {calc.tips?.length > 0 && (
        <section className="section">
          <div className="container max-w-3xl">
            <SectionTitle title="Tips & Best Practices" center={false} />
            <div className="flex flex-col gap-3">
              {calc.tips.map((tip, i) => (
                <Card key={i} hover={false} padding="p-4 px-5">
                  <div className="flex gap-3 items-start">
                    <CheckCircle2 size={20} className="text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-[15px] text-[var(--text-secondary)] leading-relaxed font-medium">
                      {tip}
                    </span>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      {calc.faqs?.length > 0 && (
        <section className="section-alt">
          <div className="container max-w-3xl">
            <SectionTitle title="Frequently Asked Questions" center={false} />
            <div className="flex flex-col gap-3">
              {calc.faqs.map((faq, i) => (
                <Card key={i} hover={false} padding="p-0" className="overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-5 text-left text-[15px] font-bold text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] transition-colors"
                  >
                    {faq.q}
                    {openFaq === i ? <ChevronUp size={20} className="text-primary-500" /> : <ChevronDown size={20} className="text-[var(--text-tertiary)]" />}
                  </button>
                  {openFaq === i && (
                    <div className="px-5 pb-5 text-[15px] leading-relaxed text-[var(--text-secondary)] animate-fade-in-up">
                      {faq.a}
                    </div>
                  )}
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Calculators */}
      {relatedCalcs.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionTitle title="Related Calculators" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedCalcs.map(rc => (
                <Link to={`/calculators/${rc.slug}`} key={rc.id} className="group">
                  <Card className="h-full">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0 transition-transform duration-300 group-hover:scale-110" style={{ background: rc.color + '15' }}>
                        {iconMap[rc.icon] || '🔢'}
                      </div>
                      <div>
                        <h3 className="text-[15px] font-bold text-[var(--text-primary)] group-hover:text-primary-600 transition-colors mb-1">
                          {rc.name}
                        </h3>
                        <p className="text-[13px] text-[var(--text-secondary)] line-clamp-1">
                          {rc.shortDesc}
                        </p>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
