import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { ArrowLeft, ShoppingCart, Download, Star, CheckCircle2, Shield, Zap, RefreshCcw, ExternalLink } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { Badge, Rating, SectionTitle } from '../components/ui/Badge';
import { getProductBySlug, products } from '../data/products';
import { useAdmin } from '../hooks/useAdmin';
import { PayPalButtons } from '@paypal/react-paypal-js';
import { useRazorpay } from 'react-razorpay';

export default function ProductDetail() {
  const { slug } = useParams();
  const { adminProducts } = useAdmin();
  const { Razorpay } = useRazorpay();
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [hasPurchased, setHasPurchased] = useState(false);

  const allProducts = [...adminProducts, ...products];
  const product = allProducts.find(p => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!product) {
    return (
      <div className="container section text-center py-24">
        <h2 className="text-2xl font-bold mb-4">Product not found</h2>
        <Link to="/products" className="text-primary-500 hover:text-primary-600 font-medium transition-colors">
          Back to Products
        </Link>
      </div>
    );
  }

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
  const otherProducts = products.filter(p => p.id !== product.id).slice(0, 3);

  const createOrder = (data, actions) => {
    return actions.order.create({
      purchase_units: [
        {
          description: product.name,
          amount: {
            currency_code: 'USD',
            value: product.price.toString(),
          },
        },
      ],
    });
  };

  const onApprove = (data, actions) => {
    setIsProcessing(true);
    return actions.order.capture().then((details) => {
      setIsProcessing(false);
      setHasPurchased(true);
    });
  };

  const handleRazorpay = () => {
    setIsProcessing(true);
    const options = {
      key: "rzp_live_T7wYG3oAFVgCV7",
      amount: Math.round(product.price * 83 * 100).toString(), // Approx 83 INR per USD
      currency: "INR", 
      name: "Calcuto Platform",
      description: product.name,
      handler: function (response) {
        setIsProcessing(false);
        setHasPurchased(true);
      },
      theme: {
        color: "#6366f1",
      },
    };

    const rzp = new Razorpay(options);
    rzp.on("payment.failed", function () {
      setIsProcessing(false);
      alert("Payment Failed. Please try again.");
    });
    rzp.open();
  };

  return (
    <div>
      <section className="relative pt-12 pb-12 bg-gradient-to-br from-primary-900 via-primary-800 to-gray-900 overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent-500/10 rounded-full blur-[60px]" />
        <div className="container relative z-10">
          <Link to="/products" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm transition-colors font-medium">
            <ArrowLeft size={16} /> All Products
          </Link>
        </div>
      </section>

      {/* Product Content */}
      <section className="section -mt-10">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 xl:gap-12 items-start relative z-20">
            {/* Left: Details */}
            <div>
              <div className={`h-72 md:h-96 rounded-2xl flex items-center justify-center text-7xl md:text-8xl mb-8 border border-[var(--border-color)] overflow-hidden shadow-lg shadow-black/5 ${
                product.thumbnail ? 'bg-transparent' : 'bg-gradient-to-br from-primary-600/10 via-accent-500/10 to-purple-600/10'
              }`}>
                {product.thumbnail ? (
                  <img src={product.thumbnail} alt={product.name} className="w-full h-full object-cover" />
                ) : (
                  product.emoji
                )}
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {product.badge && <Badge color={product.badgeColor}>{product.badge}</Badge>}
                <Badge color="var(--gray-500)">{product.category}</Badge>
              </div>

              <h1 className="text-3xl md:text-4xl font-black text-[var(--text-primary)] mb-3 tracking-tight">
                {product.name}
              </h1>

              <div className="flex items-center gap-4 mb-8">
                <Rating value={product.rating} count={product.reviewCount} size={16} />
              </div>

              {/* Description */}
              <div className="text-[var(--text-secondary)] leading-relaxed text-[15px] whitespace-pre-line mb-12">
                {product.description.split('\n').map((line, i) => {
                  const trimmed = line.trim();
                  if (trimmed.startsWith('**') && trimmed.endsWith('**')) {
                    return <h3 key={i} className="font-bold text-[var(--text-primary)] mt-6 mb-3 text-lg">{trimmed.replace(/\*\*/g, '')}</h3>;
                  }
                  if (trimmed.startsWith('- ')) {
                    return (
                      <div key={i} className="flex gap-2 mb-1.5 items-start">
                        <CheckCircle2 size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                        <span className="font-medium">{trimmed.slice(2).replace(/\*\*/g, '')}</span>
                      </div>
                    );
                  }
                  if (!trimmed) return <br key={i} />;
                  return <p key={i} className="mb-2 font-medium">{trimmed}</p>;
                })}
              </div>

              {/* Reviews */}
              <div className="mt-12">
                <SectionTitle title="Customer Reviews" center={false} className="mb-6" />
                <div className="flex flex-col gap-4">
                  {product.reviews.map((review, i) => (
                    <Card key={i} hover={false} className="p-5">
                      <div className="flex justify-between items-center mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-primary-600/10 flex items-center justify-center font-bold text-sm text-primary-600">
                            {review.name.charAt(0)}
                          </div>
                          <div>
                            <span className="font-semibold text-[15px] text-[var(--text-primary)] block mb-0.5">{review.name}</span>
                            <div className="flex items-center gap-0.5">
                              {Array.from({ length: review.rating }, (_, j) => (
                                <Star key={j} size={12} className="fill-amber-500 text-amber-500" />
                              ))}
                            </div>
                          </div>
                        </div>
                        <span className="text-xs text-[var(--text-tertiary)] font-medium">
                          {new Date(review.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </span>
                      </div>
                      <p className="text-[14px] text-[var(--text-secondary)] leading-relaxed italic">
                        "{review.text}"
                      </p>
                    </Card>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Purchase Card */}
            <div className="lg:sticky lg:top-24">
              <Card hover={false} padding="p-6 md:p-8" className="border-2 border-primary-500 shadow-xl shadow-primary-500/10">
                <div className="mb-6">
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="text-4xl font-black text-primary-600 dark:text-primary-500 font-heading tracking-tight">
                      ${product.price}
                    </span>
                    <span className="text-lg text-[var(--text-tertiary)] line-through font-medium">
                      ${product.originalPrice}
                    </span>
                  </div>
                  <Badge color="#10b981">Save {discount}% — Limited Time</Badge>
                </div>

                {hasPurchased ? (
                  <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-6 text-center mb-6 animate-fade-in-up">
                    <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto mb-3 shadow-lg shadow-emerald-500/20">
                      <CheckCircle2 size={24} />
                    </div>
                    <h3 className="text-lg font-bold text-emerald-600 dark:text-emerald-400 mb-2">
                      Payment Successful!
                    </h3>
                    <p className="text-[13px] text-emerald-700/80 dark:text-emerald-300/80 mb-5 font-medium">
                      Thank you for your purchase. You can now access your product.
                    </p>
                    {product.downloadLink ? (
                      <Button
                        fullWidth
                        size="lg"
                        icon={ExternalLink}
                        onClick={() => window.open(product.downloadLink, '_blank')}
                        className="bg-emerald-500 hover:bg-emerald-600 text-white border-transparent"
                      >
                        Access on Google Drive
                      </Button>
                    ) : (
                      <Button fullWidth size="lg" icon={Download} className="bg-emerald-500 hover:bg-emerald-600 text-white border-transparent">
                        Download Files
                      </Button>
                    )}
                  </div>
                ) : (
                  <div className="relative z-0">
                    <div className="mb-4">
                      <PayPalButtons
                        createOrder={createOrder}
                        onApprove={onApprove}
                        style={{ layout: "vertical", color: "blue", shape: "rect", label: "checkout" }}
                      />
                    </div>
                    
                    <div className="relative text-center mb-4">
                      <div className="absolute top-1/2 left-0 right-0 border-t border-[var(--border-color)] -z-10"></div>
                      <span className="bg-[var(--bg-card)] px-3 text-[13px] font-semibold text-[var(--text-tertiary)] uppercase tracking-wider">OR</span>
                    </div>

                    <Button 
                      fullWidth 
                      size="lg" 
                      onClick={handleRazorpay}
                      disabled={isProcessing}
                      className="bg-blue-600 hover:bg-blue-700 text-white border-transparent mb-2 flex items-center justify-center gap-2"
                    >
                      {isProcessing ? <RefreshCcw className="animate-spin" size={20} /> : <Zap size={20} />}
                      {isProcessing ? 'Processing...' : 'Pay via Razorpay (INR)'}
                    </Button>
                    
                    {isProcessing && (
                      <p className="text-center text-[var(--text-secondary)] mt-2 text-sm font-medium animate-pulse">
                        Processing Payment...
                      </p>
                    )}
                  </div>
                )}

                <p className="text-xs text-[var(--text-tertiary)] text-center mb-6 mt-4 font-medium">
                  Secure checkout powered by PayPal & Razorpay
                </p>

                {/* Details */}
                <div className="flex flex-col gap-3 py-5 border-y border-[var(--border-color)]">
                  <div className="flex justify-between text-[13px]">
                    <span className="text-[var(--text-secondary)] font-medium">Delivery</span>
                    <span className="font-semibold text-[var(--text-primary)]">{product.deliveryMethod}</span>
                  </div>
                  <div className="flex justify-between text-[13px]">
                    <span className="text-[var(--text-secondary)] font-medium">Format</span>
                    <span className="font-semibold text-[var(--text-primary)]">{product.fileFormat}</span>
                  </div>
                  <div className="flex justify-between text-[13px]">
                    <span className="text-[var(--text-secondary)] font-medium">Size</span>
                    <span className="font-semibold text-[var(--text-primary)]">{product.fileSize}</span>
                  </div>
                </div>

                {/* Trust */}
                <div className="flex flex-col gap-2.5 mt-5">
                  {[
                    { icon: Zap, text: 'Instant download after purchase' },
                    { icon: RefreshCcw, text: '30-day money-back guarantee' },
                    { icon: Shield, text: 'Secure payment via Stripe' },
                    { icon: Download, text: 'Free updates for 1 year' },
                  ].map(({ icon: Icon, text }, i) => (
                    <div key={i} className="flex items-center gap-2 text-[13px] text-[var(--text-secondary)] font-medium">
                      <Icon size={16} className="text-emerald-500 shrink-0" />
                      <span>{text}</span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Features List */}
              <Card hover={false} padding="p-6" className="mt-6 border border-[var(--border-color)]">
                <h3 className="text-[15px] font-bold mb-4 text-[var(--text-primary)]">
                  What's Included
                </h3>
                <div className="flex flex-col gap-2">
                  {product.features.map((feat, i) => (
                    <div key={i} className="flex gap-2.5 items-start text-[13px] text-[var(--text-secondary)] font-medium">
                      <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{feat}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Other Products */}
      {otherProducts.length > 0 && (
        <section className="section-alt">
          <div className="container">
            <SectionTitle title="You Might Also Like" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherProducts.map(p => (
                <Link to={`/products/${p.slug}`} key={p.id} className="group">
                  <Card className="h-full">
                    <div className="h-32 rounded-xl bg-[var(--bg-secondary)] flex items-center justify-center text-5xl mb-4 transition-transform duration-300 group-hover:scale-105">
                      {p.emoji}
                    </div>
                    <h3 className="text-[15px] font-bold text-[var(--text-primary)] mb-1 group-hover:text-primary-600 transition-colors">
                      {p.name}
                    </h3>
                    <div className="flex items-baseline gap-2">
                      <span className="font-bold text-primary-600 dark:text-primary-500">${p.price}</span>
                      <span className="text-[13px] text-[var(--text-tertiary)] line-through font-medium">${p.originalPrice}</span>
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
