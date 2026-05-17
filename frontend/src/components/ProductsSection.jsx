import { motion } from 'framer-motion';
import { Eye } from 'lucide-react';

const fallbackProducts = [
  { id: 1, name: 'Garam Masala', slug: 'garam-masala', short_description: 'A masterful blend of premium whole spices, stone-ground to perfection.', image_url: '/images/garam_masala.png', category: 'masala', weight: '100g', price: 249 },
  { id: 2, name: 'Biryani Masala', slug: 'biryani-masala', short_description: 'An exquisite 18-spice blend for the perfect biryani.', image_url: '/images/biryani_masala.png', category: 'masala', weight: '100g', price: 299 },
  { id: 3, name: 'Korma Masala', slug: 'korma-masala', short_description: 'A royal blend with cashews for creamy, rich curries.', image_url: '/images/korma_masala.png', category: 'masala', weight: '100g', price: 279 },
  { id: 4, name: 'Turmeric Powder', slug: 'turmeric-powder', short_description: 'Premium Erode turmeric with highest curcumin content.', image_url: '/images/turmeric_powder.png', category: 'powder', weight: '200g', price: 199 },
  { id: 5, name: 'Red Chili Powder', slug: 'red-chili-powder', short_description: 'Handpicked Guntur chilies with intense color and balanced heat.', image_url: '/images/red_chili_powder.png', category: 'powder', weight: '200g', price: 179 },
  { id: 6, name: 'Coriander Powder', slug: 'coriander-powder', short_description: 'Finest Rajasthani coriander seeds, roasted and ground.', image_url: '/images/coriander_powder.png', category: 'powder', weight: '200g', price: 149 },
];

const ProductCard = ({ product, index }) => (
  <motion.div
    className="group relative glass rounded-2xl overflow-hidden glow-border"
    initial={{ opacity: 0, y: 60 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-30px' }}
    transition={{ duration: 0.6, delay: index * 0.1 }}
    whileHover={{ y: -10 }}
  >
    {/* Image */}
    <div className="relative overflow-hidden aspect-square bg-dark-lighter">
      <motion.img
        src={product.image ? product.image : product.image_url}
        alt={product.name}
        className="w-full h-full object-cover"
        whileHover={{ scale: 1.08 }}
        transition={{ duration: 0.5 }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent opacity-60" />
      {/* Category badge */}
      <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-sans tracking-widest uppercase bg-saffron/20 text-saffron border border-saffron/20">
        {product.category}
      </span>
      {/* Hover overlay */}
      <div className="absolute inset-0 bg-dark/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-400">
        <motion.button
          className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-saffron text-dark font-sans text-sm font-semibold"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Eye size={16} /> View Details
        </motion.button>
      </div>
    </div>

    {/* Info */}
    <div className="p-6">
      <h3 className="font-serif text-lg font-bold text-cream mb-2 group-hover:text-saffron transition-colors">{product.name}</h3>
      <p className="text-text-secondary text-sm font-sans leading-relaxed mb-4">{product.short_description}</p>
      <div className="flex items-center justify-between">
        <span className="text-saffron font-serif font-bold text-lg">&#8377;{product.price}</span>
        <span className="text-text-muted text-xs font-sans">{product.weight}</span>
      </div>
    </div>
  </motion.div>
);

const ProductsSection = ({ products }) => {
  const items = products?.length ? products : fallbackProducts;

  return (
    <section id="products" className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div className="text-center mb-20" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-sans tracking-[0.25em] uppercase border border-saffron/20 text-saffron/80 mb-6">Our Collection</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-6">
            Premium Spice<br /><span className="gradient-text">Collection</span>
          </h2>
          <p className="text-text-secondary font-sans max-w-xl mx-auto">Each blend is a masterpiece of flavor, crafted with generations of expertise.</p>
          <div className="section-divider mt-8" />
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((product, i) => <ProductCard key={product.id || i} product={product} index={i} />)}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
