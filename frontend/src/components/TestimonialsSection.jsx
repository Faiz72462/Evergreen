import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const fallbackTestimonials = [
  { id: 1, customer_name: 'Chef Rajeev Malhotra', location: 'Mumbai, India', quote: 'EVERGREENSPICES has transformed my kitchen. The Garam Masala is the most aromatic I have ever used.', rating: 5 },
  { id: 2, customer_name: 'Sarah Mitchell', location: 'London, UK', quote: 'Finding EVERGREENSPICES was a game-changer. The quality and freshness are unmatched.', rating: 5 },
  { id: 3, customer_name: 'Priya Sharma', location: 'Delhi, India', quote: 'My family has been using EVERGREENSPICES for three generations. Their commitment to purity keeps us coming back.', rating: 5 },
  { id: 4, customer_name: 'David Chen', location: 'Singapore', quote: 'The Biryani Masala is absolutely incredible. Restaurant-quality flavor at home.', rating: 5 },
  { id: 5, customer_name: 'Amara Okonkwo', location: 'Dubai, UAE', quote: 'Everything about EVERGREENSPICES screams premium quality, from packaging to aroma.', rating: 5 },
];

const TestimonialCard = ({ t }) => (
  <div className="flex-shrink-0 w-[350px] md:w-[400px] glass rounded-2xl p-8 mx-3">
    <div className="flex gap-1 mb-4">
      {Array.from({ length: t.rating }).map((_, i) => (
        <Star key={i} size={16} className="text-gold fill-gold" />
      ))}
    </div>
    <p className="text-text-secondary font-sans text-sm leading-relaxed mb-6 italic">"{t.quote}"</p>
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-saffron/20 flex items-center justify-center text-saffron font-serif font-bold text-sm">
        {t.customer_name.charAt(0)}
      </div>
      <div>
        <p className="text-cream font-sans font-semibold text-sm">{t.customer_name}</p>
        <p className="text-text-muted font-sans text-xs">{t.location}</p>
      </div>
    </div>
  </div>
);

import { useRef, useState, useEffect } from 'react';

const TestimonialsSection = ({ testimonials }) => {
  const items = testimonials?.length ? testimonials : fallbackTestimonials;
  // Duplicate multiple times to create a seamless infinite track
  const doubled = [...items, ...items, ...items, ...items];

  const trackRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    
    let animationId;
    const play = () => {
      if (!isDragging && !isHovered) {
        track.scrollLeft += 1;
        // Seamless wrap logic
        const blockWidth = track.scrollWidth / 4;
        if (track.scrollLeft >= blockWidth * 2) {
          track.scrollLeft -= blockWidth;
        }
      }
      animationId = requestAnimationFrame(play);
    };
    
    play();
    return () => cancelAnimationFrame(animationId);
  }, [isDragging, isHovered]);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - trackRef.current.offsetLeft);
    setScrollLeft(trackRef.current.scrollLeft);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const track = trackRef.current;
    const x = e.pageX - track.offsetLeft;
    const walk = (x - startX) * 1.5; // Drag sensitivity
    
    track.scrollLeft = scrollLeft - walk;
    
    // Infinite drag wrapping
    const blockWidth = track.scrollWidth / 4;
    if (track.scrollLeft >= blockWidth * 3) {
       track.scrollLeft -= blockWidth;
       setStartX(e.pageX - track.offsetLeft);
       setScrollLeft(track.scrollLeft);
    } else if (track.scrollLeft <= blockWidth) {
       track.scrollLeft += blockWidth;
       setStartX(e.pageX - track.offsetLeft);
       setScrollLeft(track.scrollLeft);
    }
  };

  const stopDragging = () => setIsDragging(false);

  return (
    <section className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <motion.div className="text-center" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-sans tracking-[0.25em] uppercase border border-saffron/20 text-saffron/80 mb-6">Testimonials</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-6">
            Loved by <span className="gradient-text">Thousands</span>
          </h2>
          <div className="section-divider mt-6" />
        </motion.div>
      </div>

      {/* Draggable Auto-scrolling marquee */}
      <div className="relative overflow-hidden group">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-dark to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-dark to-transparent z-10 pointer-events-none" />
        
        <div 
          ref={trackRef}
          className={`flex overflow-x-hidden select-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={() => { stopDragging(); setIsHovered(false); }}
          onMouseEnter={() => setIsHovered(true)}
        >
          {doubled.map((t, i) => <TestimonialCard key={i} t={t} />)}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
