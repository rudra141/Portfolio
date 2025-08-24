"use client";

import { ChatInterface } from "@/components/chat-interface";
import { aiInterviewTool } from "@/ai/flows/ai-interview-tool";

export default function AiPlaygroundClient() {
    return (
        <ChatInterface
            aiFunction={aiInterviewTool}
            inputTransformer={(query) => ({ query })}
            outputTransformer={(output) => output.answer}
            title="Recruiter AI Assistant"
            promptPlaceholder="e.g., What's Rudra's best project in AI?"
        />
    )
}
