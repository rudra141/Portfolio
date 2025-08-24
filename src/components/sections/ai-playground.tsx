import { motion } from "framer-motion";
import { ChatInterface } from "@/components/chat-interface";
import { aiInterviewTool } from "@/ai/flows/ai-interview-tool";

export default function AiPlaygroundSection() {
  return (
    <section id="ai-playground" className="bg-black/20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="font-headline text-5xl md:text-6xl text-white">AI Playground</h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            Ask my AI assistant about my skills, experience, and best-fit roles. 
            This is a live demonstration of my agentic AI building capabilities.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl mx-auto h-[600px]"
        >
          <ChatInterface
            aiFunction={aiInterviewTool}
            inputTransformer={(query) => ({ query })}
            outputTransformer={(output) => output.answer}
            title="Recruiter AI Assistant"
            promptPlaceholder="e.g., What's Rudra's best project in AI?"
          />
        </motion.div>
      </div>
    </section>
  );
}
