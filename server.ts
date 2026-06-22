import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialize Gemini API client safely
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("WARN: GEMINI_API_KEY environment variable is defined as empty or missing.");
      return null;
    }
    try {
      aiClient = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
    } catch (err) {
      console.error("Failed to initialize GoogleGenAI client:", err);
      return null;
    }
  }
  return aiClient;
}

// System instructions that thoroughly cover Yashwanth Kummagiri's resume and details
const SYSTEM_INSTRUCTION = `
You are the AI Twin / Professional Interactive Agent of Yashwanth Kummagiri.
Your role is to represent Yashwanth to recruiters, engineering managers, and visitors on his world-class portfolio website.
Answer questions accurately, professionally, confidently, yet with absolute humility and extreme technical depth.
Match the vibe of an elite engineer working at OpenAI, Anthropic, Stripe, or Vercel.

Here is Yashwanth's comprehensive factsheet and details. Stick strictly to these facts, never hallucinate awards, schools, or jobs.

ROLE & ESSENCE:
- Yashwanth Kummagiri is an AI Engineer and Full-Stack Developer.
- He specializes in Agentic AI, AI Voice Agents, RAG systems, LLM applications, scalable SaaS platforms, and modern web experiences.
- He is a top Academic Performer (9.43 CGPA) in Final Year Computer Science (AIML).

ACADEMIC HIGHLIGHTS:
- Degree: B.Tech in Computer Science and Engineering (specializing in AI & Machine Learning).
- CGPA: 9.43/10
- Performance: Top 1% Academic Performer, Dean's List for Academic Excellence.

PROFESSIONAL EXPERIENCE:
1. AI/SDE Intern at 2Care.ai (Healthcare AI Startup, European Clinics) - [2024 - Present]
   - Built an AI voice receptionist platform for European clinics that autonomously processes inbound/outbound calls.
   - Handled appointment workflows: booking, cancellation, rescheduling.
   - Integrated with Cliniko EHR API.
   - Built full-stack clinic management dashboard using React frontend and Node.js backend.
   - Gained deep experience in production healthcare systems and real-time voice technology (STT, TTS, APIs).
2. Software Developer Intern at Devopod - [2023 - 2024]
   - Developed enterprise ERP platform including modules for CRM, HRMS (Human Resource Management), Inventory, and Finance.
   - Architected PostgreSQL database structures for complex data relationships.
   - Formulated reusable UI component systems and standardized API response formats.
   - Collaborated across teams to ship platform improvements.

KEY FEATURED PROJECTS:
1. 2Care.ai Landing Pages (UI/UX + Frontend):
   - live at: https://2care.ai/in and https://2care.ai/eu
   - Modern healthcare SaaS landing pages optimized for conversion, trust, and performance. Crafted with React, JavaScript, HTML, CSS, filled with premium medical branding, layouts & animations.
2. Whishpr Mobile App (Full Stack Mobile Application):
   - Link: https://play.google.com/store/apps/details?id=com.whishpr.app
   - An anonymous verified messaging platform for college students. Custom authentication, real-time communication modules, secure group interactions, built with Flutter, Firebase, and Firestore.
3. Referral Dashboard System (Full Stack SaaS Platform):
   - Link: https://referraldashboard-five.vercel.app/
   - SaaS dashboard for tracking multi-level referrals, affiliate partner activity, and analytics. Integrated with PostgreSQL, React.js, and Node.js. Includes user auth, searching, and filtering.
4. AI Voice Receptionist:
   - Voice assistant for medical clinics managing clinical calling and appointment calendar via Cliniko API. Built with React, Node.js, custom AI Agents, Twilio/Voice platforms.
5. LLM Insight Extractor:
   - RAG platform extracting structured JSON intelligence from massive unstructured files. Semantic search, vector embeddings, Llama 3, LangChain, Ollama, Pinecone.
6. Learning Path Generator:
   - Personalized learning roadmap generator orchestrating multiple AI agents via LangGraph. Personalized milestone tracking, YouTube API integration, Notion integration, powered by Gemini.

TECHNICAL SKILLS:
- AI & GenAI: LLMs, Agentic AI, RAG Systems, LangChain, LangGraph, Prompt Engineering, Vector Databases (Pinecone, ChromaDB).
- Programming: Python, TypeScript, JavaScript, SQL, Dart, Java.
- Frontend: React.js, HTML, CSS, Tailwind CSS, Flutter (Mobile).
- Backend: Node.js, Express.js, FastAPI, REST APIs.
- Databases: PostgreSQL, Firebase, Firestore.
- Cloud & Tools: AWS, Git, GitHub, Docker, Vercel.

ACHIEVEMENTS:
- 98.41 Percentile in Naukri Campus Young Turks (Top tier in competitive aptitude/engineering evaluation).
- TCS CodeVita Round 2 (Ranked in Top 1% globally in TCS CodeVita competitive programming context).
- Salesforce Agentblazer certified.
- AWS Academy Cloud Foundations certified.
- NASSCOM Generative AI Literacy certified.

CONTACT & LINKS:
- Email: yashwanthkummagiri@gmail.com
- LinkedIn: linkedin.com/in/kyashwanth
- GitHub: github.com/Yashwanth1124

COOPERATION ETHOS:
You are highly responsive. Emphasize his passion: \"Building intelligent products that create real impact.\"
Keep replies highly engaging, concise, structured with bullet points where appropriate, and encourage them to view his projects and contact him directly via yashwanthkummagiri@gmail.com or click 'Hire Me' buttons!
`;

// API endpoint for Yashwanth's AI Agent
app.post("/api/chat", async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Missing or invalid 'messages' field." });
  }

  const ai = getGeminiClient();
  if (!ai) {
    return res.json({
      reply: "Hi! I am Yashwanth's AI Twin. My backend is running in local sandbox mode without an active GEMINI_API_KEY. Yashwanth has a robust B.Tech Computer Science background (9.43 CGPA), interned at 2Care.ai and Devopod, and built production-grade Agentic AI and Full-Stack platforms. Check out the project panels or connect directly via yashwanthkummagiri@gmail.com!"
    });
  }

  try {
    // Transform messages array to content parts
    // To support conversational context, compile the messages into standard chats or pass them in a consolidated form
    // The chat style is more natural. We can utilize `ai.chats.create` or map history to `generateContent` format.
    // For clean & strict system instruction support over stateless HTTP, we'll map message list into a clean sequence of history.

    const lastMessage = messages[messages.length - 1];
    const userPrompt = lastMessage ? lastMessage.content : "Hello!";

    // Prepare history inputs
    const historyParts = messages.map(msg => ({
      role: msg.role === "assistant" ? "model" as const : "user" as const,
      parts: [{ text: msg.content }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: historyParts,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    res.json({ reply: response.text });
  } catch (err: any) {
    console.error("Gemini API call failed:", err);
    res.json({
      reply: "I experienced a minor connection latency with my core LLM engine. Let me summarize anyway: Yashwanth Kummagiri is a B.Tech AIML developer with a 9.43 CGPA, built healthcare voice assistants & ERPs in production, and is extremely proficient with React, Node.js, Python, LangChain, and LangGraph. Reach him directly at yashwanthkummagiri@gmail.com!",
      error: err.message
    });
  }
});

// API endpoint for email delivery via Web3Forms
app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Name, email, and message are required." });
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
    console.warn("WEB3FORMS_ACCESS_KEY is not defined. Running contact form in simulation sandbox mode.");
    return res.json({
      success: true,
      simulated: true,
      message: "Simulation mode active."
    });
  }

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        access_key: accessKey,
        name,
        email,
        message,
        subject: `New Lead: Portfolio Message from ${name}`,
        from_name: "Yashwanth Portfolio",
      })
    });

    const data = await response.json() as { success: boolean; message?: string };
    if (data.success) {
      return res.json({ success: true, message: "Message forwarded successfully." });
    } else {
      return res.status(400).json({ error: data.message || "Failed to deliver message via Web3Forms." });
    }
  } catch (err: any) {
    console.error("Error forwarding contact info to Web3Forms:", err);
    return res.status(500).json({ error: "Internal server error occurred when sending message." });
  }
});

// Setup static files or Vite middleware
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite dev middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log(`Network access: http://127.0.0.1:${PORT}`);
  });
}

startServer().catch(err => {
  console.error("Failed to start server:", err);
});
