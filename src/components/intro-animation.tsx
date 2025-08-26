
"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type IntroAnimationProps = {
    onComplete: () => void;
};

export default function IntroAnimation({ onComplete }: IntroAnimationProps) {
  const [show, setShow] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Only attempt to create and play audio on the client-side
    if (typeof window !== 'undefined') {
      audioRef.current = new Audio('/netflix-intro.mp3');
      audioRef.current.play().catch(error => {
          console.error("Audio play failed:", error);
          // If autoplay fails, we should still proceed with the animation and completion.
      });
    }

    const timer = setTimeout(() => {
      setShow(false);
    }, 2000); // Slightly shorter than the onAnimationComplete to allow fade-out

    return () => {
      clearTimeout(timer);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    };
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {show && (
        <motion.div
          className="fixed inset-0 bg-black flex items-center justify-center z-[100]"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.h1
            className="font-headline text-8xl md:text-9xl text-primary"
            style={{ textShadow: "0 0 5px rgba(0,0,0,0.7), 0 0 10px rgba(0,0,0,0.7)" }}
            initial={{ scale: 0.8, opacity: 0.8 }}
            animate={{ scale: 1.2, opacity: 1 }}
            transition={{ duration: 2.5, ease: "easeIn" }}
          >
            RUDRA RANJAN
          </motion.h1>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
