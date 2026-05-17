import { motion } from 'framer-motion';
import { Trophy, Award, Star } from 'lucide-react';

const iconMap = { trophy: Trophy, award: Award, star: Star };

const fallbackAwards = [
  { id: 1, title: 'Best Spice Brand 2025', subtitle: 'Awarded for exceptional quality and consistency in spice production.', year: '2025', icon: 'trophy' },
  { id: 2, title: 'Global Taste Excellence', subtitle: 'Recognized for outstanding flavor profiles meeting international standards.', year: '2024', icon: 'award' },
  { id: 3, title: 'Premium Export Quality Award', subtitle: 'Honored for maintaining highest quality in exports to 20+ countries.', year: '2024', icon: 'star' },
];

const AwardsSection = ({ awards }) => {
  const items = awards?.length ? awards : fallbackAwards;

  return (
    <section className="relative py-32 overflow-hidden bg-dark-lighter">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div className="text-center mb-20" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-sans tracking-[0.25em] uppercase border border-gold/30 text-gold/80 mb-6">Recognition</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-6">
            Awards &<br /><span className="gradient-text-gold">Recognition</span>
          </h2>
          <div className="section-divider mt-6" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {items.map((a, i) => {
            const Icon = iconMap[a.icon] || Trophy;
            return (
              <motion.div
                key={a.id || i}
                className="group relative glass rounded-2xl p-8 text-center border border-gold/10 hover:border-gold/30 transition-all duration-500"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                whileHover={{ y: -8 }}
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  <div className="w-20 h-20 mx-auto rounded-full bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 group-hover:animate-glow-pulse transition-all duration-300">
                    <Icon size={36} className="text-gold" />
                  </div>
                  <span className="text-gold/60 text-xs font-sans tracking-widest uppercase">{a.year}</span>
                  <h3 className="font-serif text-xl font-bold gradient-text-gold mt-2 mb-3">{a.title}</h3>
                  <p className="text-text-secondary text-sm font-sans leading-relaxed">{a.subtitle}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AwardsSection;
