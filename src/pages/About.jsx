import { Link } from 'react-router-dom';
import { Users, Calculator, Target, Award, Heart, Globe, ArrowRight } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { SectionTitle } from '../components/ui/Badge';

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="relative pt-16 pb-14 bg-gradient-to-br from-primary-900 via-primary-800 to-gray-900 overflow-hidden">
        <div className="absolute top-1/4 right-[10%] w-60 h-60 rounded-full bg-purple-500/15 blur-[50px]" />
        <div className="absolute bottom-0 left-[5%] w-40 h-40 rounded-full bg-accent-500/10 blur-[40px]" />
        <div className="container relative z-10 max-w-3xl text-center mx-auto">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-5 tracking-tight">
            About Calcuto.pro
          </h1>
          <p className="text-lg text-white/60 leading-relaxed max-w-2xl mx-auto">
            We believe everyone deserves access to professional-grade calculation tools.
            Our mission is to make financial literacy and smart decision-making accessible to all.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="section">
        <div className="container max-w-4xl">
          <SectionTitle
            title="Our Mission"
            subtitle="Empowering smarter decisions through accessible tools."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { icon: Calculator, title: 'Free Forever', desc: 'All calculators are free to use, with no sign-ups or limits. We believe essential tools should be accessible.', color: 'text-primary-500 bg-primary-500/10' },
              { icon: Target, title: 'Accuracy First', desc: 'Every formula is verified by industry experts. We use the same calculations used by financial institutions.', color: 'text-emerald-500 bg-emerald-500/10' },
              { icon: Heart, title: 'User-Centric', desc: 'Designed for real people, not just finance experts. Clean, intuitive interfaces that anyone can use.', color: 'text-rose-500 bg-rose-500/10' },
              { icon: Globe, title: 'Global Reach', desc: 'Built for a worldwide audience with support for multiple currencies and measurement systems.', color: 'text-violet-500 bg-violet-500/10' },
            ].map((item, i) => (
              <Card key={i} className="group">
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${item.color}`}>
                  <item.icon size={26} />
                </div>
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

      {/* Stats */}
      <section className="section-alt">
        <div className="container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {[
              { value: '50K+', label: 'Active Users' },
              { value: '2.5M+', label: 'Calculations' },
              { value: '15', label: 'Free Calculators' },
              { value: '4.8', label: 'Average Rating' },
            ].map((stat, i) => (
              <div key={i} className="p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-sm">
                <div className="text-4xl font-black font-heading text-primary-600 mb-2">
                  {stat.value}
                </div>
                <p className="text-[var(--text-secondary)] text-sm font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 bg-gradient-to-br from-primary-800 to-gray-900 overflow-hidden text-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary-500/15 blur-[80px] pointer-events-none" />
        <div className="container relative z-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Ready to get started?
          </h2>
          <p className="text-lg text-primary-100/70 mb-8 max-w-md mx-auto">
            Try any of our 15 free calculators — no sign-up required.
          </p>
          <Link to="/calculators">
            <Button size="xl" iconRight={ArrowRight} className="bg-white text-primary-900 hover:bg-gray-100 shadow-xl shadow-black/20">
              Explore Calculators
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
