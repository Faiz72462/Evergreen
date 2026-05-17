import { motion } from 'framer-motion';

const fallbackGallery = [
  { id: 1, title: 'The Art of Spice Blending', image_url: '/images/gallery_1.png', category: 'macro' },
  { id: 2, title: 'Traditional Indian Cooking', image_url: '/images/gallery_2.png', category: 'cooking' },
  { id: 3, title: 'Heritage Spice Markets', image_url: '/images/about_market.png', category: 'market' },
  { id: 4, title: 'Premium Spice Collection', image_url: '/images/hero_bg.png', category: 'packaging' },
];

const GallerySection = ({ gallery }) => {
  const items = gallery?.length ? gallery : fallbackGallery;

  return (
    <section id="gallery" className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div className="text-center mb-20" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-sans tracking-[0.25em] uppercase border border-saffron/20 text-saffron/80 mb-6">Gallery</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-6">
            Visual <span className="gradient-text">Journey</span>
          </h2>
          <div className="section-divider mt-6" />
        </motion.div>

        {/* Proportional Masonry */}
        <div className="columns-1 md:columns-2 gap-6 space-y-6">
          {items.map((img, i) => (
            <motion.div
              key={img.id || i}
              className="group relative rounded-2xl overflow-hidden break-inside-avoid"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <img
                src={img.image ? img.image : img.image_url}
                alt={img.title}
                className={`w-full object-cover rounded-2xl group-hover:scale-110 transition-transform duration-700 ${i % 3 === 0 ? 'h-[400px]' : 'h-[250px]'}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end p-6">
                <div>
                  <span className="text-saffron text-xs font-sans tracking-widest uppercase">{img.category}</span>
                  <h4 className="text-cream font-serif font-bold text-lg mt-1">{img.title}</h4>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
