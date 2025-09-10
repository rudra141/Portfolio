
"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Play, Loader, Square } from "lucide-react";
import { voiceNarration } from "@/ai/flows/voice-narration";
import { useToast } from "@/hooks/use-toast";

export default function AboutSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { toast } = useToast();

  const bio =
    "As a Data Analyst, Agentic AI Builder, and SaaS Innovator, I craft intelligent solutions that drive business growth. My passion lies at the intersection of data, automation, and user-centric product development. I transform complex datasets into actionable insights, build autonomous AI agents that streamline operations, and design scalable SaaS products that users love. Explore my work to see how I'm shaping the future of technology, one project at a time.";

  const handlePlayNarration = async () => {
    if (isPlaying && audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
      return;
    }

    setIsLoading(true);
    try {
      if (!audioRef.current || !audioRef.current.src) {
        const result = await voiceNarration(bio);
        audioRef.current = new Audio(result.media);
        audioRef.current.onended = () => setIsPlaying(false);
      }
      await audioRef.current.play();
      setIsPlaying(true);
    } catch (error) {
      console.error("Error generating or playing narration:", error);
      toast({
        title: "Error",
        description: "Could not play the narration. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="about" className="overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-5 gap-12 items-center"
        >
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:col-span-2"
          >
            <div className="relative aspect-square md:aspect-[3/4] rounded-lg overflow-hidden shadow-2xl shadow-primary/20">
              <Image
                src="https://user-attachments.githubusercontent.com/169389234/354784260-23a73ac5-c49b-4e89-a2dd-b88301130d2d.jpeg"
                alt="Rudra Ranjan"
                fill
                style={{ objectFit: "cover" }}
                className="scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent" />
            </div>
          </motion.div>
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="md:col-span-3"
          >
            <h2 className="font-headline text-5xl md:text-6xl text-white mb-4">
              About Me
            </h2>
            <div className="h-1 w-24 bg-primary mb-8" />
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              {bio}
            </p>
            <Button onClick={handlePlayNarration} disabled={isLoading} className="bg-primary hover:bg-primary/90">
              {isLoading ? (
                <Loader className="mr-2 h-4 w-4 animate-spin" />
              ) : isPlaying ? (
                <Square className="mr-2 h-4 w-4" />
              ) : (
                <Play className="mr-2 h-4 w-4" />
              )}
              {isLoading ? "Loading..." : isPlaying ? "Stop Narration" : "Play Voice Narration"}
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
