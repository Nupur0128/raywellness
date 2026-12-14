import { Hero } from '../components/Hero';
import { ShopByCategoryBar } from '../components/ShopByCategoryBar';
import { BrandStory } from '../components/BrandStory';
import { CategoryShowcase } from '../components/CategoryShowcase';
import { FeaturedProducts } from '../components/FeaturedProducts';
import { Offers } from '../components/Offers';
import { OurStorySection } from '../components/OurStorySection';
import { IngredientShowcase } from '../components/IngredientShowcase';
import { Rituals } from '../components/Rituals';
import { Testimonials } from '../components/Testimonials';
import { Journal } from '../components/Journal';
import { InstagramGallery } from '../components/InstagramGallery';
import { Newsletter } from '../components/Newsletter';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function Home() {
  useDocumentTitle(
    'RAY WELLNESS — Botanical Skincare, Haircare & Everyday Rituals',
    'Discover RAY WELLNESS — luxury botanical skincare, haircare, bodycare, and holistic wellness rituals inspired by nature.'
  );

  return (
    <main>
      <Hero />
      <ShopByCategoryBar />
      <BrandStory />
      <CategoryShowcase />
      <FeaturedProducts />
      <Offers />
      <OurStorySection />
      <IngredientShowcase />
      <Rituals />
      <Testimonials />
      <Journal />
      <InstagramGallery />
      <Newsletter />
    </main>
  );
}
