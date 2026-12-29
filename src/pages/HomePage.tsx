import { BrandStorySection } from '../components/home/BrandStorySection';
import { CategoryShowcase } from '../components/home/CategoryShowcase';
import { EditorialPromoBanner } from '../components/home/EditorialPromoBanner';
import { FeaturedCollection } from '../components/home/FeaturedCollection';
import { HeroCampaign } from '../components/home/HeroCampaign';
import { NewArrivalsSection } from '../components/home/NewArrivalsSection';
import { NewsletterSection } from '../components/home/NewsletterSection';
import { TrendingSection } from '../components/home/TrendingSection';
import { PageTransition } from '../components/ui/MotionPrimitives';

export function HomePage() {
  return (
    <PageTransition>
      <HeroCampaign />
      <CategoryShowcase />
      <NewArrivalsSection />
      <FeaturedCollection />
      <EditorialPromoBanner />
      <TrendingSection />
      <BrandStorySection />
      <NewsletterSection />
    </PageTransition>
  );
}
