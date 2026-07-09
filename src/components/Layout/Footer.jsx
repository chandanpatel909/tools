import { Link } from 'react-router-dom';
import { Calculator, Mail, MessageCircle, Code2, Users } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: 'Calculators',
      links: [
        { to: '/calculators/loan-emi-calculator', label: 'Loan EMI' },
        { to: '/calculators/compound-interest-calculator', label: 'Compound Interest' },
        { to: '/calculators/bmi-calculator', label: 'BMI Calculator' },
        { to: '/calculators/roi-calculator', label: 'ROI Calculator' },
        { to: '/calculators', label: 'View All →' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { to: '/blog', label: 'Blog' },
        { to: '/products', label: 'Digital Products' },
        { to: '/about', label: 'About Us' },
        { to: '/contact', label: 'Contact' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { to: '#', label: 'Privacy Policy' },
        { to: '#', label: 'Terms of Service' },
        { to: '#', label: 'Cookie Policy' },
        { to: '#', label: 'Disclaimer' },
      ],
    },
  ];

  return (
    <footer className="bg-[var(--bg-secondary)] border-t border-[var(--border-color)] pt-16 pb-8 mt-16">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4 group">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary-600 to-purple-600 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300">
                <Calculator size={18} className="text-white" />
              </div>
              <span className="font-heading font-extrabold text-xl text-[var(--text-primary)]">
                calcuto<span className="text-primary-600">.pro</span>
              </span>
            </Link>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-xs mb-5">
              Free, accurate, and beautifully designed calculator tools for finance, health, business, and everyday use.
            </p>
            <div className="flex gap-3">
              {[MessageCircle, Code2, Users, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-md flex items-center justify-center bg-[var(--bg-tertiary)] text-[var(--text-secondary)] border border-[var(--border-color)] hover:bg-primary-50 hover:text-primary-600 dark:hover:bg-primary-500/10 dark:hover:text-primary-400 transition-colors"
                  aria-label="Social link"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {footerLinks.map(section => (
            <div key={section.title}>
              <h4 className="font-heading font-bold text-[15px] mb-4 text-[var(--text-primary)] tracking-wide">
                {section.title}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {section.links.map(link => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-[var(--text-secondary)] hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[var(--border-color)] pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-[var(--text-tertiary)] font-medium">
            © {currentYear} calcuto.pro — All rights reserved.
          </p>
          <p className="text-xs text-[var(--text-tertiary)] font-medium">
            Built with ❤️ for better financial decisions.
          </p>
        </div>
      </div>
    </footer>
  );
}
