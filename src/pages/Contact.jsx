import { useState } from 'react';
import { Mail, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import { SectionTitle } from '../components/ui/Badge';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (name, value) => {
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div>
      {/* Header */}
      <section className="relative pt-12 pb-10 bg-gradient-to-br from-primary-900 via-primary-800 to-gray-900 overflow-hidden text-center">
        <div className="absolute top-0 right-[20%] w-60 h-60 rounded-full bg-accent-500/10 blur-[50px]" />
        <div className="container relative z-10">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-3 tracking-tight">
            Contact Us
          </h1>
          <p className="text-lg text-white/60 max-w-lg mx-auto">
            Have a question, suggestion, or partnership inquiry? We'd love to hear from you.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_280px] gap-8 items-start">
            {/* Form */}
            <Card hover={false} padding="p-8">
              {submitted ? (
                <div className="text-center py-12 animate-fade-in-up">
                  <CheckCircle2 size={48} className="text-emerald-500 mx-auto mb-4" />
                  <h2 className="text-2xl font-bold mb-2 text-[var(--text-primary)]">
                    Message Sent!
                  </h2>
                  <p className="text-[var(--text-secondary)]">
                    We'll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h2 className="text-xl font-bold mb-6 text-[var(--text-primary)]">
                    Send us a Message
                  </h2>
                  <div className="flex flex-col gap-5">
                    <Input
                      name="name"
                      label="Your Name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                    />
                    <Input
                      name="email"
                      label="Email Address"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                    />
                    <Input
                      name="subject"
                      label="Subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="How can we help?"
                    />
                    <div className="flex flex-col gap-1.5">
                      <label className="text-sm font-semibold text-[var(--text-secondary)] font-heading">
                        Message
                      </label>
                      <textarea
                        value={form.message}
                        onChange={e => handleChange('message', e.target.value)}
                        placeholder="Tell us more..."
                        rows={5}
                        className="px-4 py-3 bg-transparent border-2 border-[var(--border-color)] rounded-lg text-base text-[var(--text-primary)] resize-y outline-none transition-all duration-200 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 placeholder:text-gray-400"
                      />
                    </div>
                    <Button type="submit" size="lg" icon={Send} fullWidth>
                      Send Message
                    </Button>
                  </div>
                </form>
              )}
            </Card>

            {/* Info */}
            <div className="flex flex-col gap-4">
              {[
                { icon: Mail, title: 'Email', info: 'hello@calcuto.pro' },
                { icon: MapPin, title: 'Location', info: 'Worldwide (Remote)' },
                { icon: Clock, title: 'Response Time', info: 'Within 24 hours' },
              ].map(({ icon: Icon, title, info }, i) => (
                <Card key={i} hover={false} className="group">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center shrink-0">
                      <Icon size={18} className="text-primary-600" />
                    </div>
                    <div>
                      <div className="text-[13px] text-[var(--text-tertiary)] font-medium">{title}</div>
                      <div className="text-[15px] font-semibold text-[var(--text-primary)]">{info}</div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
