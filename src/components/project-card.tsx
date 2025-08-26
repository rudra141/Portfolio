
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type ProjectCardProps = {
  project: {
    title: string;
    description: string;
    techStack: string[];
    link: string;
    image: string;
    dataAiHint: string;
  };
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.div
      className="relative shrink-0 w-full aspect-video rounded-lg overflow-hidden group cursor-pointer"
      whileHover={{ scale: 1.05, zIndex: 10 }}
      transition={{ duration: 0.3 }}
    >
      <div className="absolute inset-0 bg-black">
        <Image
          src={project.image}
          alt={project.title}
          width={1280}
          height={720}
          className="transition-transform duration-300 group-hover:scale-110 object-contain w-full h-full"
          data-ai-hint={project.dataAiHint}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      <div className="absolute inset-0 p-4 flex flex-col justify-end">
        <motion.h3
          className="font-headline text-2xl text-white drop-shadow-lg"
          initial={{ y: 20, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          {project.title}
        </motion.h3>

        <motion.div
          className="absolute inset-0 bg-black/90 p-4 flex flex-col justify-center items-center text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
        >
          <h4 className="font-headline text-2xl text-primary">{project.title}</h4>
          <p className="text-sm text-muted-foreground mt-2 mb-4 max-w-md mx-auto">{project.description}</p>
          <div className="flex flex-wrap gap-2 justify-center mb-4">
            {project.techStack.map((tech) => (
              <Badge key={tech} variant="secondary" className="bg-gray-700 text-gray-300">{tech}</Badge>
            ))}
          </div>
          <Button
            variant="default"
            size="sm"
            className="bg-primary hover:bg-primary/90"
            onClick={() => window.open(project.link, "_blank")}
          >
            View Project
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
}
