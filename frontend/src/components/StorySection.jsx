import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Leaf, Globe, Sparkles } from 'lucide-react';

const stories = [
  {
    icon: Leaf,
    title: 'From Sacred Indian Soil',
    description: 'Our journey begins in the lush spice gardens of Kerala, the turmeric fields of Erode, and the chili farms of Guntur.',
    accent: 'from-green-500/20 to-transparent',
  },
  {
    icon: Sparkles,
    title: 'Crafted with Mastery',
    description: 'Each spice is hand-selected, sun-dried, and stone-ground using time-honored techniques passed down through generations.',
    accent: 'from-saffron/20 to-transparent',
  },
  {
    icon: Globe,
    title: 'To Global Kitchens',
    description: 'From the aromatic bazaars of India to restaurants worldwide, our spices bring authentic flavors to every corner of the globe.',
    accent: 'from-gold/20 to-transparent',
  },
];

const StoryCard = ({ story, index }) => (
  <motion.div
    className="group relative glass rounded-2xl p-8 hover:bg-dark-card/80 transition-all duration-500"
    initial={{ opacity: 0, y: 60 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-50px' }}
    transition={{ duration: 0.7, delay: index * 0.2 }}
    whileHover={{ y: -8 }}
  >
    <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${story.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
    <div className="relative z-10">
      <div className="w-14 h-14 rounded-xl bg-saffron/10 flex items-center justify-center mb-6 group-hover:bg-saffron/20 transition-colors">
        <story.icon size={28} className="text-saffron" />
      </div>
      <span className="text-6xl font-serif font-bold text-dark-border absolute top-4 right-6 group-hover:text-saffron/10 transition-colors">
        0{index + 1}
      </span>
      <h3 className="text-xl font-serif font-bold text-cream mb-3">{story.title}</h3>
      <p className="text-text-secondary font-sans text-sm leading-relaxed">{story.description}</p>
    </div>
  </motion.div>
);

const StorySection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section id="story" ref={ref} className="relative py-32 overflow-hidden">
      <motion.div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full" style={{ y: bgY, background: 'radial-gradient(circle, rgba(232,134,12,0.06) 0%, transparent 60%)' }} />
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div className="text-center mb-20" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-sans tracking-[0.25em] uppercase border border-saffron/20 text-saffron/80 mb-6">Our Journey</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-6">
            From Indian Farms<br /><span className="gradient-text">To Global Kitchens</span>
          </h2>
          <div className="section-divider mt-6" />
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6">
          {stories.map((story, i) => <StoryCard key={i} story={story} index={i} />)}
        </div>
      </div>
    </section>
  );
};

export default StorySection;
