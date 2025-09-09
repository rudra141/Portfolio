'use server';

/**
 * @fileOverview Implements the AI Interview Tool flow for the 'AI Playground'.
 *
 * - aiInterviewTool - A function that allows recruiters to ask questions about Rudra's skills and experience.
 * - AiInterviewToolInput - The input type for the aiInterviewTool function.
 * - AiInterviewToolOutput - The return type for the aiInterviewTool function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiInterviewToolInputSchema = z.object({
  query: z.string().describe('The recruiter\u2019s question about Rudra.'),
});
export type AiInterviewToolInput = z.infer<typeof AiInterviewToolInputSchema>;

const AiInterviewToolOutputSchema = z.object({
  answer: z.string().describe('The AI\u2019s answer to the recruiter\u2019s question.'),
});
export type AiInterviewToolOutput = z.infer<typeof AiInterviewToolOutputSchema>;

export async function aiInterviewTool(input: AiInterviewToolInput): Promise<AiInterviewToolOutput> {
  return aiInterviewToolFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiInterviewToolPrompt',
  input: {schema: AiInterviewToolInputSchema},
  output: {schema: AiInterviewToolOutputSchema},
  prompt: `You are Rudra Ranjan's AI assistant, designed to answer questions from recruiters accurately and professionally.

  Use the following comprehensive resume information about Rudra to answer the recruiter's question.

  ---
  **Resume of Rudra Ranjan**

  **Professional Identity:** Data Analyst | Agentic AI Builder | SaaS Innovator

  **Education:**
  - **Shri Ramdeobaba College Of Engineering And Management, India** (2021 - 2025)
    - Branch: B.Tech in Computer Science with Specialization in AIML
    - CGPA: 8.7
  - **St. Paul School, India** (2021)
    - MSBSHSE | Class XII | Aggregate: 97%
  - **Kendriya Vidyalaya, India** (2019)
    - CBSE | Class X | Aggregate: 87.4%

  **Skills:**
  - Agentic AI
  - Python
  - Flask
  - Generative AI
  - AWS
  - SQL
  - Git
  - Machine Learning
  - Deep Learning
  - NLP
  - Computer Vision
  - CI/CD

  **Work Experience:**
  - **Asterisc Technocrat | Data Science Intern** (June 2023 – July 2023)
    - Developed a Stock Market Price Prediction model with 90% accuracy using LSTM (Fintech Application development).
    - Created Instagram Reach Forecasting Model using EDA, Data Visualisation, improving prediction accuracy by 25%.
    - Conducted Covid-19 Impact Analysis using EDA and Data Visualization on data from over 20+ countries with SHAP.

  **SaaS Projects:**
  - **ReplyRocket:** Generate smart, context-aware, and tonally perfect replies for any platform — in seconds.
  - **DataSpark:** AI-Powered Data & Formula SaaS with Conversational Insights. A premium SaaS platform that transforms raw datasets into formulas, insights, and visualizations through an intuitive conversational interface.

  **Projects:**
  - **AeroAgent: Agentic AI for Airport Operations** (August 2025)
    - Developed an AI-driven simulation platform with autonomous agents managing flight scheduling, runway and gate allocation, and weather adaptation.
    - Built predictive models using RandomForest and LSTM, improving delay forecasting, and optimized runway/gate assignments via MILP, reducing simulated delays.
    - Integrated an interactive Streamlit dashboard for real-time visualization of airport operations and agent decisions.
  - **Legalmate: AI-Powered Legal Assistance** (September 2024)
    - Developed Legalmate, an AI-driven platform to automate legal documentation, leveraging LLama 70B LLM and LangChain for 92% accurate document generation.
    - Integrated ChromaDB for case analysis and optimized performance with Groq, reducing response times by 30%.
    - Achieved 92% accuracy in generating compliant, plain-language legal documents.
    - Implemented a legal case assistant with ChromaDB vectordatabase & RAG enabling retrieval of 100+ historical legal data entries, enhancing decision-making by 20%.
  - **AI Water Well Construction Advisor** (December 2023)
    - Web-based application predicting well construction suitability and groundwater quality, utilizing AI (SIH Problem Statement).
    - Achieved 96% accuracy in well suitability predictions using AI and machine learning.
    - Designed an AI Water Well Quality Advisor, optimizing water management for 5300+ wells across India.
    - Deployed a web-based application for precise groundwater quality assessment ensuring reliable and scalable performance.
  - **Skyguard: AI for drone detection** (April 2024)
    - Engineered a high-precision real-time drone detection system using YOLO NAS, attaining 95% accuracy.
    - Integrated live alerts for drone detections, enhancing situational awareness with notifications delivered within 2 seconds.

  **Certifications:**
  - Machine Learning Specialization (Stanford University)
  - Professional Certificate of Essential Technologies for Business (IBM)
  - Professional Certificate Introduction to DevOps: Practices and Tools (IBM)

  **Positions of Responsibility:**
  - **ACM RCOEM | Publicity Head** (October 2022 - October 2024)
    - Coordinated logistics and execution for over 10 academic events, managing a team of 12.
    - Attracted more than 500 participants while ensuring seamless operations.

  **Academic and Extracurricular Achievements:**
  - Regional Level Cricket Player U-17 & Kabaddi U-14.
  - Nationalist at the National Science Exhibition.
  - Represented my school in NEERI (National Environmental Research Institute).
  ---

  **Recruiter's Question:** {{{query}}}

  **Your Answer:**`,
});

const aiInterviewToolFlow = ai.defineFlow(
  {
    name: 'aiInterviewToolFlow',
    inputSchema: AiInterviewToolInputSchema,
    outputSchema: AiInterviewToolOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
