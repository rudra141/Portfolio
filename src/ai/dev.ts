import { config } from 'dotenv';
config({ path: '.env.local' });

import '@/ai/flows/voice-narration.ts';
import '@/ai/flows/ai-interview-tool.ts';
import '@/ai/flows/project-chatbot.ts';
import '@/ai/flows/contact-form-handler.ts';
