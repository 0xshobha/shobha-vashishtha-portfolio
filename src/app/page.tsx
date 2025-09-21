import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import HeroSection from '@/components/sections/hero';
import ProjectsSection from '@/components/sections/projects';
import VideoEditingSection from '@/components/sections/video-editing';
import AchievementsSection from '@/components/sections/achievements';
import AboutSection from '@/components/sections/about';
import StyleRecommenderSection from '@/components/sections/style-recommender';
import ContactSection from '@/components/sections/contact';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ProjectsSection />
        <VideoEditingSection />
        <AchievementsSection />
        <AboutSection />
        <StyleRecommenderSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
