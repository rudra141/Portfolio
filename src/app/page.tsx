import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import HeroSection from '@/components/sections/hero';
import AboutSection from '@/components/sections/about';
import ProjectsSection from '@/components/sections/projects';
import SkillsSection from '@/components/sections/skills';
import AiPlaygroundSection from '@/components/sections/ai-playground';
import WelcomeSound from '@/components/welcome-sound';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <AiPlaygroundSection />
      </main>
      <Footer />
      <WelcomeSound />
    </div>
  );
}
