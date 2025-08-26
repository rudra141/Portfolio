
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { profiles } from "@/lib/data";

type ProfileSelectionProps = {
  onProfileSelect: (profileName: string) => void;
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
    },
  },
};

export default function ProfileSelection({ onProfileSelect }: ProfileSelectionProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center text-white">
      <motion.h1 
        className="text-4xl md:text-5xl font-headline mb-12"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        Who's Watching?
      </motion.h1>
      <motion.div 
        className="grid grid-cols-2 md:grid-cols-4 gap-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {profiles.map((profile) => (
          <motion.div
            key={profile.name}
            variants={itemVariants}
            className="flex flex-col items-center group"
          >
            <button onClick={() => onProfileSelect(profile.name)} className="focus:outline-none">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-md overflow-hidden transition-transform duration-300 transform group-hover:scale-110 group-hover:border-4 border-primary">
                <Image
                  src={profile.image}
                  alt={profile.name}
                  width={160}
                  height={160}
                  className="object-cover w-full h-full"
                  data-ai-hint={profile.dataAiHint}
                />
              </div>
            </button>
            <h2 className="mt-4 text-lg text-muted-foreground group-hover:text-white transition-colors duration-300">
              {profile.name}
            </h2>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
