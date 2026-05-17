import { useState, useEffect } from 'react';
import { fetchProducts, fetchTestimonials, fetchAwards, fetchGallery, fetchStats } from '../api/axios';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import StorySection from '../components/StorySection';
import ProductsSection from '../components/ProductsSection';
import AboutSection from '../components/AboutSection';
import ExperienceSection from '../components/ExperienceSection';
import WhyChooseSection from '../components/WhyChooseSection';
import TestimonialsSection from '../components/TestimonialsSection';
import AwardsSection from '../components/AwardsSection';
import GallerySection from '../components/GallerySection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';

const Home = () => {
  const [data, setData] = useState({
    products: [],
    testimonials: [],
    awards: [],
    gallery: [],
    stats: [],
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const [productsRes, testimonialsRes, awardsRes, galleryRes, statsRes] = await Promise.allSettled([
          fetchProducts(),
          fetchTestimonials(),
          fetchAwards(),
          fetchGallery(),
          fetchStats(),
        ]);
        setData({
          products: productsRes.status === 'fulfilled' ? productsRes.value.data.results || productsRes.value.data : [],
          testimonials: testimonialsRes.status === 'fulfilled' ? testimonialsRes.value.data.results || testimonialsRes.value.data : [],
          awards: awardsRes.status === 'fulfilled' ? awardsRes.value.data.results || awardsRes.value.data : [],
          gallery: galleryRes.status === 'fulfilled' ? galleryRes.value.data.results || galleryRes.value.data : [],
          stats: statsRes.status === 'fulfilled' ? statsRes.value.data.results || statsRes.value.data : [],
        });
      } catch (err) {
        console.log('API unavailable, using fallback data');
      }
    };
    loadData();
  }, []);

  return (
    <main className="bg-dark min-h-screen">
      <Navbar />
      <HeroSection />
      <StorySection />
      <ProductsSection products={data.products} />
      <AboutSection stats={data.stats} />
      <ExperienceSection />
      <WhyChooseSection />
      <TestimonialsSection testimonials={data.testimonials} />
      <AwardsSection awards={data.awards} />
      <GallerySection gallery={data.gallery} />
      <ContactSection />
      <Footer />
    </main>
  );
};

export default Home;
