import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

const fallbackStats = [
  { id: 1, label: 'Years Experience', value: 25, suffix: '+' },
  { id: 2, label: 'Spice Products', value: 100, suffix: '+' },
  { id: 3, label: 'Countries Served', value: 20, suffix: '+' },
  { id: 4, label: 'Happy Customers', value: 50000, suffix: '+' },
];

const Counter = ({ target, suffix }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
};

const AboutSection = ({ stats }) => {
  const items = stats?.length ? stats : fallbackStats;

  return (
    <section id="about" className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative rounded-2xl overflow-hidden">
              <img src="/images/about_market.png" alt="Indian spice market" className="w-full h-[500px] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent" />
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-sans tracking-[0.25em] uppercase border border-saffron/20 text-saffron/80 mb-6">Our Heritage</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-cream mb-6">
              A Legacy of<br /><span className="gradient-text">Pure Flavors</span>
            </h2>
            <p className="text-text-secondary font-sans leading-relaxed mb-4">
              For over two decades, EVERGREENSPICES has been the guardian of authentic Indian spice traditions. Born in the heartlands of India, we bring the purest, most aromatic spices from farm to your kitchen.
            </p>
            <p className="text-text-secondary font-sans leading-relaxed mb-8">
              Every product passes through rigorous quality checks to ensure purity, aroma, and export-grade excellence. Our commitment to hygiene, authenticity, and tradition makes us the trusted choice of families and chefs worldwide.
            </p>
            <div className="section-divider mb-8" style={{ margin: '0 0 2rem 0' }} />

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {items.map((stat, i) => (
                <motion.div
                  key={stat.id || i}
                  className="text-center"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                >
                  <div className="text-3xl font-serif font-bold gradient-text mb-1">
                    <Counter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-text-muted text-xs font-sans tracking-wider uppercase">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
