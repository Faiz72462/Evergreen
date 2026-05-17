import { motion } from 'framer-motion';
import { Sprout, ChefHat, ShieldCheck, Globe, Wind, Palette } from 'lucide-react';

const features = [
  { icon: Sprout, title: 'Farm Fresh Ingredients', description: 'Sourced directly from organic farms across India for maximum freshness.' },
  { icon: ChefHat, title: 'Authentic Indian Taste', description: 'Traditional recipes and techniques preserving original flavors.' },
  { icon: ShieldCheck, title: 'Hygienic Processing', description: 'State-of-the-art facilities with strict quality control standards.' },
  { icon: Globe, title: 'Export Quality', description: 'Meeting international standards for global distribution.' },
  { icon: Wind, title: 'Rich Aroma', description: 'Carefully processed to retain natural essential oils and aroma.' },
  { icon: Palette, title: 'No Artificial Colors', description: '100% natural ingredients with no additives or preservatives.' },
];

const WhyChooseSection = () => (
  <section className="relative py-32 overflow-hidden bg-dark-lighter">
    <div className="max-w-7xl mx-auto px-6">
      <motion.div className="text-center mb-20" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
        <span className="inline-block px-4 py-1.5 rounded-full text-xs font-sans tracking-[0.25em] uppercase border border-saffron/20 text-saffron/80 mb-6">Why Choose Us</span>
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-6">
          The EVERGREEN<br /><span className="gradient-text">Difference</span>
        </h2>
        <div className="section-divider mt-6" />
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((f, i) => (
          <motion.div
            key={i}
            className="group glass rounded-2xl p-8 hover:bg-dark-card/80 transition-all duration-500"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -6, boxShadow: '0 20px 60px rgba(232,134,12,0.1)' }}
          >
            <div className="w-14 h-14 rounded-xl bg-saffron/10 flex items-center justify-center mb-6 group-hover:bg-saffron/20 group-hover:scale-110 transition-all duration-300">
              <f.icon size={28} className="text-saffron" />
            </div>
            <h3 className="font-serif text-lg font-bold text-cream mb-3 group-hover:text-saffron transition-colors">{f.title}</h3>
            <p className="text-text-secondary text-sm font-sans leading-relaxed">{f.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseSection;
