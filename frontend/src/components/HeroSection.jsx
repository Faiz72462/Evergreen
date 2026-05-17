import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ChevronDown } from 'lucide-react';

const FloatingParticles = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {Array.from({ length: 20 }).map((_, i) => (
      <div
        key={i}
        className="particle"
        style={{
          left: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 15}s`,
          animationDuration: `${15 + Math.random() * 10}s`,
          width: `${2 + Math.random() * 4}px`,
          height: `${2 + Math.random() * 4}px`,
          opacity: 0.2 + Math.random() * 0.4,
          background: i % 3 === 0
            ? 'rgba(232, 134, 12, 0.5)'
            : i % 3 === 1
            ? 'rgba(212, 168, 67, 0.4)'
            : 'rgba(139, 69, 19, 0.4)',
        }}
      />
    ))}
  </div>
);

const HeroSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section id="hero" ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div
        className="absolute inset-0"
        style={{ y, scale }}
      >
        <img
          src="/images/hero_bg.png"
          alt="Premium Indian spices"
          className="w-full h-full object-cover"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-dark/60 via-dark/40 to-dark" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark/70 via-transparent to-dark/70" />
      </motion.div>

      {/* Floating Particles */}
      <FloatingParticles />

      {/* Smoke overlay */}
      <div className="smoke-overlay" />

      {/* Content */}
      <motion.div
        className="relative z-10 text-center px-6 max-w-5xl mx-auto"
        style={{ opacity }}
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 3.2 }}
          className="mb-6"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-sans tracking-[0.25em] uppercase
                           border border-saffron/30 text-saffron bg-saffron/5">
            Est. 2000 &mdash; Premium Indian Spices
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1] mb-6"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 3.4 }}
        >
          <span className="text-cream">The Soul of</span>
          <br />
          <span className="gradient-text">Authentic Indian</span>
          <br />
          <span className="text-cream">Spices</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          className="text-text-secondary font-sans text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 3.8 }}
        >
          Handcrafted premium spice blends, sourced from the finest Indian farms.
          Every grain carries centuries of tradition, every aroma tells a story.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 4.1 }}
        >
          <motion.button
            className="px-8 py-4 rounded-full font-sans font-semibold text-sm tracking-wider uppercase
                       bg-gradient-to-r from-saffron to-saffron-dark text-dark
                       shadow-lg shadow-saffron/25 hover:shadow-saffron/40
                       transition-shadow duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.querySelector('#products')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Explore Collection
          </motion.button>

          <motion.button
            className="px-8 py-4 rounded-full font-sans font-semibold text-sm tracking-wider uppercase
                       border border-cream/20 text-cream hover:border-saffron/50 hover:text-saffron
                       transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.querySelector('#story')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Discover Flavors
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4.5 }}
      >
        <span className="text-text-muted text-xs tracking-widest uppercase font-sans">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={20} className="text-saffron/60" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
