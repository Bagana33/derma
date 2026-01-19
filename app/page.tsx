import { HeroSection } from '@/components/home/hero-section';
import { ServicesPreview } from '@/components/home/services-preview';
import { FeaturesSection } from '@/components/home/features-section';
import { TestimonialsSection } from '@/components/home/testimonials-section';
import { CTASection } from '@/components/home/cta-section';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesPreview />
      <FeaturesSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
