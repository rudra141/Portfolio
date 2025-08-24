"use client";

import { motion } from "framer-motion";
import { skills } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
    },
  }),
};

export default function SkillsSection() {
  return (
    <section id="skills" className="bg-background/90">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="font-headline text-5xl md:text-6xl text-white">Skills</h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            A look into my technical capabilities, presented like Netflix genres.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.category}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              className="group"
            >
              <Card className="bg-gray-900/50 border-gray-800 h-full transition-all duration-300 hover:border-primary hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20">
                <CardHeader>
                  <div className="flex items-center gap-4">
                     <skill.icon className="w-10 h-10 text-primary" />
                     <CardTitle className="font-headline text-3xl text-white">
                       {skill.category}
                     </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 h-20">{skill.description}</p>
                  <div className="w-full h-4 rounded-full bg-gray-700 overflow-hidden">
                    <motion.div
                      className="h-full bg-primary"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%`}}
                      viewport={{ once: true, amount: 0.8 }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
