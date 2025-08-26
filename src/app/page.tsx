
"use client";

import { useState, useEffect } from 'react';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import HeroSection from '@/components/sections/hero';
import AboutSection from '@/components/sections/about';
import ProjectsSection from '@/components/sections/projects';
import SkillsSection from '@/components/sections/skills';
import AiPlaygroundSection from '@/components/sections/ai-playground';
import WelcomeSound from '@/components/welcome-sound';
import IntroAnimation from '@/components/intro-animation';
import ProfileSelection from '@/components/profile-selection';

export default function Home() {
  const [introComplete, setIntroComplete] = useState(false);
  const [profileSelected, setProfileSelected] = useState(false);
  const [selectedProfile, setSelectedProfile] = useState<string | null>(null);

  useEffect(() => {
    const hasSeenIntro = sessionStorage.getItem('hasSeenIntro');
    if (hasSeenIntro) {
      setIntroComplete(true);
      // If they've seen the intro, we can assume they also selected a profile
      const storedProfile = sessionStorage.getItem('selectedProfile');
      if (storedProfile) {
        setSelectedProfile(storedProfile);
        setProfileSelected(true);
      }
    }
  }, []);
  
  const handleIntroComplete = () => {
    setIntroComplete(true);
    sessionStorage.setItem('hasSeenIntro', 'true');
  }

  const handleProfileSelect = (profileName: string) => {
    setSelectedProfile(profileName);
    setProfileSelected(true);
    sessionStorage.setItem('selectedProfile', profileName);
  };

  if (!introComplete) {
    return <IntroAnimation onComplete={handleIntroComplete} />;
  }
  
  if (!profileSelected) {
    return <ProfileSelection onProfileSelect={handleProfileSelect} />;
  }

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
