import { AboutSection } from '@/components/features/home/AboutSection';
import { ExpertiseSection } from '@/components/features/home/ExpertiseSection';
import { HeroSection } from '@/components/features/home/HeroSection';

export default function Page() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ExpertiseSection />
    </main>
  );
}
