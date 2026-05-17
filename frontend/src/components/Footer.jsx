import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

const footerLinks = {
  'Quick Links': ['Home', 'About Us', 'Products', 'Gallery', 'Contact'],
  'Products': ['Garam Masala', 'Biryani Masala', 'Korma Masala', 'Turmeric Powder', 'Red Chili Powder'],
  'Support': ['FAQ', 'Shipping', 'Returns', 'Privacy Policy', 'Terms'],
};

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative bg-dark border-t border-dark-border">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="mb-4">
              <span className="text-2xl font-serif font-bold gradient-text">EVERGREEN</span>
              <span className="text-2xl font-serif font-bold text-cream">SPICES</span>
            </div>
            <p className="text-text-secondary text-sm font-sans leading-relaxed mb-6">
              Premium handcrafted Indian spices, bringing authentic flavors from Indian farms to global kitchens since 2000.
            </p>
            <div className="section-divider" style={{ margin: 0, width: '50px' }} />
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-cream font-serif font-bold text-sm tracking-wider uppercase mb-4">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-text-secondary text-sm font-sans hover:text-saffron transition-colors duration-200">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-dark-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-xs font-sans">
            &copy; {new Date().getFullYear()} EVERGREENSPICES. All rights reserved.
          </p>
          <motion.button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full glass flex items-center justify-center text-saffron hover:bg-saffron/10 transition-colors"
            whileHover={{ y: -4 }}
          >
            <ArrowUp size={18} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
