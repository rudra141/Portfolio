
"use client";

import { motion } from "framer-motion";
import ProjectCard from "@/components/project-card";
import { projects } from "@/lib/data";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Bot } from "lucide-react";
import { ChatInterface } from "@/components/chat-interface";
import { projectChatbot } from "@/ai/flows/project-chatbot";
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const projectCategories = Object.keys(projects) as (keyof typeof projects)[];

export default function ProjectsSection() {
  return (
    <section id="projects" className="bg-background">
      <div className="container mx-auto px-4 space-y-20">
        {projectCategories.map((category) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-headline text-4xl text-white mb-8">{category}</h2>
            <Carousel
              opts={{
                align: "center",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-4">
                {projects[category].map((project, index) => (
                   <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/2">
                      <div className="p-1">
                        <ProjectCard project={project} />
                      </div>
                   </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="text-white hover:text-primary"/>
              <CarouselNext className="text-white hover:text-primary"/>
            </Carousel>
          </motion.div>
        ))}
      </div>
      
      <div className="fixed bottom-6 right-6 z-40">
        <Popover>
          <PopoverTrigger asChild>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1, type: "spring" }}
            >
              <Button size="lg" className="rounded-full bg-primary hover:bg-primary/90 shadow-2xl shadow-primary/30">
                <Bot className="mr-2"/>
                Ask about my projects
              </Button>
            </motion.div>
          </PopoverTrigger>
          <PopoverContent className="w-80 md:w-[400px] h-[500px] p-0 mr-4 border-primary bg-transparent backdrop-blur-xl">
             <ChatInterface
              aiFunction={projectChatbot}
              inputTransformer={(query) => ({ query })}
              outputTransformer={(output) => output.response}
              title="Project Assistant"
              promptPlaceholder="e.g., Tell me about the AI support system"
            />
          </PopoverContent>
        </Popover>
      </div>
    </section>
  );
}
