import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const ExperienceSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      {/* Atmospheric BG */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark-lighter to-dark" />
        <motion.div className="absolute top-1/4 left-0 w-full h-1/2" style={{ y: y1 }}>
          <div className="w-full h-full" style={{ background: 'radial-gradient(ellipse at 30% 50%, rgba(232,134,12,0.08) 0%, transparent 50%)' }} />
        </motion.div>
        <motion.div className="absolute top-1/3 right-0 w-full h-1/2" style={{ y: y2 }}>
          <div className="w-full h-full" style={{ background: 'radial-gradient(ellipse at 70% 50%, rgba(139,69,19,0.08) 0%, transparent 50%)' }} />
        </motion.div>
      </div>

      <motion.div className="relative z-10 max-w-7xl mx-auto px-6" style={{ opacity }}>
        <div className="text-center mb-16">
          <motion.span className="inline-block px-4 py-1.5 rounded-full text-xs font-sans tracking-[0.25em] uppercase border border-saffron/20 text-saffron/80 mb-6" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            The Experience
          </motion.span>
          <motion.h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-6" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            Feel the <span className="gradient-text">Aroma</span>
          </motion.h2>
        </div>

        {/* Layered imagery */}
        <div className="grid md:grid-cols-3 gap-6 items-center">
          <motion.div className="rounded-2xl overflow-hidden" initial={{ opacity: 0, x: -60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <img src="/images/gallery_1.png" alt="Spice macro" className="w-full h-80 object-cover rounded-2xl hover:scale-105 transition-transform duration-700" />
          </motion.div>
          <motion.div className="rounded-2xl overflow-hidden md:-mt-12" initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}>
            <img src="/images/hero_bg.png" alt="Spice collection" className="w-full h-96 object-cover rounded-2xl hover:scale-105 transition-transform duration-700" />
          </motion.div>
          <motion.div className="rounded-2xl overflow-hidden" initial={{ opacity: 0, x: 60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.4 }}>
            <img src="/images/gallery_2.png" alt="Indian cooking" className="w-full h-80 object-cover rounded-2xl hover:scale-105 transition-transform duration-700" />
          </motion.div>
        </div>

        <motion.p className="text-center text-text-secondary font-sans text-lg max-w-2xl mx-auto mt-12 leading-relaxed" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.6 }}>
          Close your eyes and imagine the warm embrace of freshly ground spices. Every pinch of EVERGREENSPICES carries the essence of centuries-old traditions.
        </motion.p>
      </motion.div>
    </section>
  );
};

export default ExperienceSection;
