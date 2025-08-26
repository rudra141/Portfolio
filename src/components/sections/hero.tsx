"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Play, Info } from "lucide-react";
import { useEffect, useState } from "react";
import Image from "next/image";

const taglines = ["Automation Architect...", "Data Whisperer...", "SaaS Visionary..."];

export default function HeroSection() {
  const [currentTaglineIndex, setCurrentTaglineIndex] = useState(0);
  const [typedTagline, setTypedTagline] = useState("");

  useEffect(() => {
    const fullTagline = taglines[currentTaglineIndex];
    let typingTimeout: NodeJS.Timeout;

    if (typedTagline.length < fullTagline.length) {
      typingTimeout = setTimeout(() => {
        setTypedTagline(fullTagline.slice(0, typedTagline.length + 1));
      }, 100);
    } else {
      typingTimeout = setTimeout(() => {
        setCurrentTaglineIndex((prevIndex) => (prevIndex + 1) % taglines.length);
        setTypedTagline("");
      }, 2000);
    }

    return () => clearTimeout(typingTimeout);
  }, [typedTagline, currentTaglineIndex]);
  
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="h-screen min-h-[700px] flex items-center justify-center relative text-white text-center"
    >
      <div className="absolute inset-0 bg-background/50 z-0">
         <Image 
            src="https://github.com/user-attachments/assets/69fbb6ba-ab3b-4a22-97e1-f0860c612730"
            alt="DataSpark UI"
            fill
            className="object-cover opacity-30"
            data-ai-hint="data analytics dashboard"
         />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>

      <motion.div
        className="relative z-10 p-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="font-headline text-7xl md:text-9xl tracking-wider uppercase">
          Rudra Ranjan
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground mt-4">
          Data Analyst | Agentic AI Builder | SaaS Innovator
        </p>
        <div className="mt-8 h-8 text-lg text-primary">
          <span>{typedTagline}</span>
          <span className="animate-ping">|</span>
        </div>
        <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold w-full sm:w-auto"
            onClick={() => scrollToSection('projects')}
          >
            <Play className="mr-2" />
            Watch My Work
          </Button>
          <Button
            variant="secondary"
            size="lg"
            className="bg-gray-700/70 hover:bg-gray-600/70 text-white font-bold w-full sm:w-auto"
            onClick={() => scrollToSection('about')}
          >
            <Info className="mr-2" />
            More About Me
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
