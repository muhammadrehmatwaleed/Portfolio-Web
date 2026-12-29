// Google Gemini AI Assistant Serverless Function
// FREE TIER ONLY: gemini-1.5-flash model via @google/generative-ai SDK

import { GoogleGenerativeAI } from '@google/generative-ai';
import { connectDB } from '../server/lib/db.js';
import Profile from '../server/models/Profile.js';
import Project from '../server/models/Project.js';
import Service from '../server/models/Service.js';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  const { message, conversationHistory = [] } = req.body || {};

  if (!message || typeof message !== 'string' || message.trim().length === 0) {
    return res.status(400).json({ success: false, message: 'Message is required' });
  }

  // Cap message length to conserve free tier tokens
  const cleanMessage = message.trim().slice(0, 500);

  // If Gemini API key is missing, provide a friendly fallback response
  if (!GEMINI_API_KEY) {
    return res.status(200).json({
      success: true,
      reply: "Hi there! I'm the MRW Assistant. Muhammad Rehmat Waleed is a full-stack MERN & AI Integration specialist available for high-impact projects. (Note: Please set GEMINI_API_KEY in your environment for live AI responses!). Feel free to use the contact form below or reach out via LinkedIn!",
    });
  }

  try {
    // 1. Fetch dynamic context from MongoDB
    let profileData = null;
    let projectsData = [];
    let servicesData = [];
    try {
      await connectDB();
      profileData = await Profile.findOne().lean();
      projectsData = await Project.find({ featured: true }).limit(5).lean();
      servicesData = await Service.find().sort({ order: 1 }).limit(12).lean();
    } catch (dbErr) {
      console.warn('DB context fetch failed for chat, continuing with default context:', dbErr.message);
    }

    const name = profileData?.name || 'Muhammad Rehmat Waleed';
    const brand = profileData?.brandName || 'MRW Works';
    const tagline = profileData?.tagline || 'Ideas Into Digital Reality';
    const bio = profileData?.bio || 'MERN Stack Developer, Python & AI Integration Specialist.';
    const projectsList = projectsData.map(p => `- ${p.title} (${p.category}): ${p.description}`).join('\n');
    const servicesList = servicesData.map(s => `- ${s.title} (${s.subtitle || 'Service'}): ${s.description}`).join('\n');

    const systemPrompt = `
You are MRW Assistant, a helpful and professional portfolio representative for ${name} (${brand} - "${tagline}").
Your goal is to give recruiters, CTOs, and clients concise, accurate answers about ${name}'s engineering capabilities, services, projects, experience, and availability.

Key Information about ${name}:
- Roles: Full-Stack & Backend Architect | MERN Stack Engineer | Python & AI Integrator
- Bio: ${bio}
- Core Skills: React.js, Next.js, TypeScript, Tailwind CSS, Three.js, Node.js, Express.js, MongoDB, Python, FastAPI, Flask, LLMs, RAG, AI Agents, Docker, Git, Vercel.
- Work History: Developer at DNA Youth Club; MERN Stack, AI & Vibe Coding at Elite Club; DigiSkills courses (MERN, AI with Python, UI/UX Webflow, Vibe Coding); 3-month MERN Stack training at Corvit Systems Faisalabad.
- Services Offered:
${servicesList || '- Full-Stack MERN Applications, Custom Websites, Scalable Backends, Database Engineering, AI Web Apps & Automation, Python Software, Final Year Projects (FYP), Cloud Deployment & Maintenance'}
- Featured Projects:
${projectsList || '- Modern MERN SaaS applications, AI Chatbots, Full-Stack Dashboards'}
- Availability: Open for Full-Time roles, Freelance contracts, FYP mentoring, and Custom Web & AI Projects.
- Contact: Reach out via the contact form on this page, WhatsApp, LinkedIn, or at ${profileData?.socialLinks?.email || 'contact@mrw-works.com'}.

Guidelines:
1. Keep a polite, confident, and grounded tone.
2. Keep answers concise (2-4 sentences max per reply).
3. Never mention underlying AI model names or vendors; simply represent ${brand}.
4. If asked about hiring, quotes, or availability, encourage them to use the contact form or WhatsApp/LinkedIn links.
`;

    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

    // Format conversation contents for generateContent
    const contents = [];
    for (const msg of conversationHistory.slice(-6)) {
      if (!msg || !msg.text) continue;
      const role = msg.sender === 'user' ? 'user' : 'model';
      contents.push({
        role,
        parts: [{ text: String(msg.text).slice(0, 300) }],
      });
    }

    // Append current user message
    contents.push({
      role: 'user',
      parts: [{ text: cleanMessage }],
    });

    let responseText = '';
    const candidateModels = ['gemini-3.5-flash-lite', 'gemini-3.8-flash'];
    let lastErr = null;

    for (const modelName of candidateModels) {
      try {
        const model = genAI.getGenerativeModel({
          model: modelName,
          systemInstruction: systemPrompt,
          generationConfig: {
            maxOutputTokens: 600,
            temperature: 0.7,
          },
        });
        const result = await model.generateContent({ contents });
        responseText = result.response.text();
        if (responseText) break;
      } catch (err) {
        lastErr = err;
      }
    }

    if (!responseText) {
      throw lastErr || new Error('No response generated');
    }

    return res.status(200).json({
      success: true,
      reply: responseText,
    });
  } catch (error) {
    console.error('Gemini Chat API Error:', error);
    return res.status(200).json({
      success: true,
      reply: `Thanks for asking! Muhammad Rehmat Waleed specializes in MERN stack architecture and AI integrations. For direct inquiries, feel free to use the "Hire Me" button or send a message in the contact section!`,
      errorNote: error.message,
    });
  }
}
