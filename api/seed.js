import { connectDB } from '../server/lib/db.js';
import User from '../server/models/User.js';
import Profile from '../server/models/Profile.js';
import Project from '../server/models/Project.js';
import Testimonial from '../server/models/Testimonial.js';
import { hashPassword } from '../server/lib/auth.js';

export const initialData = {
  admin: {
    email: process.env.ADMIN_EMAIL || 'admin@mrw-works.com',
    password: process.env.ADMIN_PASSWORD || 'AdminSecurePassword123!',
  },
  profile: {
    name: 'Muhammad Rehmat Waleed',
    brandName: 'MRW Works',
    tagline: 'Ideas Into Digital Reality',
    roles: [
      'Full Stack & Backend Architect',
      'MERN Stack Developer',
      'Node.js & REST API Specialist',
      'AI Integration Specialist',
      'Vibe Coder',
      'Building What Matters',
    ],
    bio: 'High-impact full-stack developer, robust backend systems architect, and AI integrator crafting scalable, production-ready web platforms. Dedicated to architecting resilient Node.js/Express backends, high-throughput RESTful microservices, MongoDB/SQL data layers, and automated generative AI workflows.',
    avatarUrl: '/mrw-hero.jpg',
    resumeUrl: '/resume.pdf',
    availableForHire: true,
    availabilityStatusText: 'Available for Full-time & High-Impact Freelance',
    stats: {
      projectsCompleted: 28,
      yearsExperience: 3,
      technologiesMastered: 22,
      happyClients: 19,
    },
    skills: [
      {
        category: 'Frontend Development',
        items: [
          { name: 'React 18 / Vite', level: 'Expert', icon: 'Code' },
          { name: 'TailwindCSS / Glassmorphism', level: 'Expert', icon: 'Palette' },
          { name: 'Next.js (App Router)', level: 'Advanced', icon: 'Layers' },
          { name: 'Framer Motion / Micro-interactions', level: 'Expert', icon: 'Sparkles' },
          { name: 'State Management (Redux/Zustand)', level: 'Advanced', icon: 'Cpu' },
          { name: 'Responsive UI/UX Architecture', level: 'Expert', icon: 'Layout' },
        ],
      },
      {
        category: 'Backend Engineering & Architecture',
        items: [
          { name: 'Node.js & Express.js Architecture', level: 'Expert', icon: 'Server' },
          { name: 'RESTful APIs & Microservices', level: 'Expert', icon: 'Globe' },
          { name: 'MongoDB Atlas & PostgreSQL / SQL', level: 'Expert', icon: 'Database' },
          { name: 'Cloud Infrastructure & System Design', level: 'Expert', icon: 'Cloud' },
          { name: 'JWT, OAuth & Auth Security', level: 'Expert', icon: 'ShieldCheck' },
          { name: 'Database Optimization & Indexing', level: 'Expert', icon: 'Zap' },
          { name: 'Cloudinary & S3 Asset Pipelines', level: 'Advanced', icon: 'Image' },
          { name: 'Redis Caching & High Performance', level: 'Advanced', icon: 'Zap' },
        ],
      },
      {
        category: 'AI Integration & Automation',
        items: [
          { name: 'Google Gemini API (1.5 Flash/Pro)', level: 'Expert', icon: 'Bot' },
          { name: 'LangChain & RAG Workflows', level: 'Advanced', icon: 'Workflow' },
          { name: 'Prompt Engineering & System Personas', level: 'Expert', icon: 'Terminal' },
          { name: 'Context Retrieval & Vector Search', level: 'Intermediate', icon: 'Search' },
          { name: 'AI Chatbots & Conversational UI', level: 'Expert', icon: 'MessageSquare' },
        ],
      },
      {
        category: 'Tools & DevOps',
        items: [
          { name: 'Git & GitHub Collaboration', level: 'Expert', icon: 'GitBranch' },
          { name: 'Postman API Testing', level: 'Expert', icon: 'Send' },
          { name: 'CI/CD & Cloud Deployments', level: 'Expert', icon: 'Zap' },
          { name: 'Docker Container Basics', level: 'Intermediate', icon: 'Box' },
          { name: 'VS Code & Vibe Coding Mastery', level: 'Expert', icon: 'Laptop' },
        ],
      },
    ],
    experienceTimeline: [
      {
        title: 'Lead Full Stack & AI Developer',
        company: 'MRW Works',
        period: '2024 - Present',
        description: 'Architecting custom MERN web platforms, building high-throughput Node.js backend systems, and integrating Google Gemini AI workflows with 99.9% uptime on robust cloud architectures.',
        technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Gemini API', 'TailwindCSS'],
      },
      {
        title: 'MERN Stack Web Developer',
        company: 'Freelance & Contract Tech Solutions',
        period: '2023 - 2024',
        description: 'Delivered 20+ responsive web applications for international clients, optimizing core web vitals, implementing secure JWT auth, and designing sleek dark-themed dashboards.',
        technologies: ['React', 'Express', 'MongoDB Atlas', 'REST APIs', 'Cloudinary'],
      },
      {
        title: 'Frontend Engineer & UI Specialist',
        company: 'Digital Innovation Lab',
        period: '2022 - 2023',
        description: 'Engineered high-performance interactive interfaces, component libraries, and dynamic client-side state engines with Framer Motion animations.',
        technologies: ['JavaScript ES6+', 'React', 'TailwindCSS', 'CSS3/HTML5'],
      },
    ],
    socialLinks: {
      github: 'https://github.com/MuhammadRehmatWaleed',
      linkedin: 'https://linkedin.com/in/muhammad-rehmat-waleed',
      email: 'rehmat.waleed@example.com',
      upwork: 'https://upwork.com',
      fiverr: 'https://fiverr.com',
    },
  },
  projects: [
    {
      title: 'AI-Powered SaaS Hub & Assistant',
      category: 'AI & Integrations',
      description: 'Next-generation SaaS platform integrating Google Gemini 1.5 Flash for automated code analysis, smart summarization, and interactive conversational workflows with full user auth.',
      longDescription: 'A comprehensive full-stack solution featuring token-optimized Gemini AI interactions, MongoDB Atlas data persistence, streaming responses, and glassmorphic dashboards.',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
      tags: ['React', 'Node.js', 'Gemini AI', 'MongoDB', 'TailwindCSS'],
      githubUrl: 'https://github.com/MuhammadRehmatWaleed/ai-saas-platform',
      liveUrl: 'https://ai-hub-demo.vercel.app',
      featured: true,
      order: 1,
    },
    {
      title: 'DevSphere - MERN Developer Community & Marketplace',
      category: 'Full Stack',
      description: 'Full-stack developer platform featuring real-time project showcasing, collaborative code snippet sharing, Cloudinary asset uploads, and secure JWT authentication.',
      longDescription: 'Engineered with Mongoose aggregation pipelines, role-based access control, responsive dark mode design, and high-performance Express RESTful API architecture.',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
      tags: ['MERN Stack', 'Node.js', 'Express', 'JWT Auth', 'Cloudinary'],
      githubUrl: 'https://github.com/MuhammadRehmatWaleed/devsphere-mern',
      liveUrl: 'https://devsphere-demo.vercel.app',
      featured: true,
      order: 2,
    },
    {
      title: 'NeonCommerce - Modern High-End E-Commerce Platform',
      category: 'Full Stack',
      description: 'Ultra-sleek e-commerce storefront featuring dynamic filtering, smooth cart state management, checkout simulation, and comprehensive admin dashboard.',
      longDescription: 'Features micro-animations, instantaneous client-side search, order tracking, and lightning-fast page transitions.',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=1200&q=80',
      tags: ['React', 'TailwindCSS', 'Framer Motion', 'Express', 'MongoDB'],
      githubUrl: 'https://github.com/MuhammadRehmatWaleed/neon-commerce',
      liveUrl: 'https://neon-commerce-demo.vercel.app',
      featured: true,
      order: 3,
    },
    {
      title: 'CryptoPulse - Real-time Market Analytics & Sentiment AI',
      category: 'Frontend',
      description: 'Interactive cryptocurrency tracking dashboard with interactive charting, price prediction models, and live market sentiment indicators.',
      longDescription: 'Built with Chart.js, TailwindCSS neon accents, real-time WebSocket data feeds, and responsive mobile-first views.',
      image: 'https://images.unsplash.com/photo-1642543492481-44e81e3914a7?auto=format&fit=crop&w=1200&q=80',
      tags: ['React', 'TailwindCSS', 'Chart.js', 'REST APIs'],
      githubUrl: 'https://github.com/MuhammadRehmatWaleed/cryptopulse-analytics',
      liveUrl: 'https://cryptopulse-demo.vercel.app',
      featured: false,
      order: 4,
    },
  ],
  testimonials: [
    {
      name: 'Alex Vance',
      role: 'Tech Lead',
      company: 'OmniDigital Labs',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      content: 'Muhammad Rehmat Waleed is an outstanding full-stack engineer. He delivered our complex MERN platform ahead of schedule with immaculate UI polish and seamless AI capabilities.',
      rating: 5,
    },
    {
      name: 'Sophia Martinez',
      role: 'Product Manager',
      company: 'Apex Cloud Solutions',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
      content: 'Working with Rehmat was effortlessly smooth. His eye for neon aesthetics, clean code architecture, and proactive communication makes him an immediate asset to any engineering team.',
      rating: 5,
    },
    {
      name: 'David Chen',
      role: 'Founder & CEO',
      company: 'Veloce AI',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      content: 'The Gemini AI chatbot and custom dashboard he built for us converted visitors at double our previous rate. Highly recommended for any serious MERN stack or AI integration project!',
      rating: 5,
    },
  ],
};

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    await connectDB();

    // 1. Seed or update Admin User
    const adminEmail = initialData.admin.email.toLowerCase().trim();
    const existingAdmin = await User.findOne({ email: adminEmail });
    if (!existingAdmin) {
      const hashedPassword = await hashPassword(initialData.admin.password);
      await User.create({
        email: adminEmail,
        password: hashedPassword,
        role: 'admin',
      });
      console.log('Admin user created successfully:', adminEmail);
    }

    // 2. Seed or update Profile
    let profile = await Profile.findOne();
    if (!profile) {
      profile = await Profile.create(initialData.profile);
    } else {
      profile = await Profile.findByIdAndUpdate(profile._id, { $set: initialData.profile }, { new: true });
    }

    // 3. Seed Projects if none exist
    const projectCount = await Project.countDocuments();
    if (projectCount === 0) {
      await Project.insertMany(initialData.projects);
    }

    // 4. Seed Testimonials if none exist
    const testimonialCount = await Testimonial.countDocuments();
    if (testimonialCount === 0) {
      await Testimonial.insertMany(initialData.testimonials);
    }

    return res.status(200).json({
      success: true,
      message: 'Database seeded successfully with MRW Works data!',
      adminEmail: initialData.admin.email,
    });
  } catch (error) {
    console.error('Seed error:', error);
    return res.status(500).json({ success: false, message: 'Seeding failed', error: error.message });
  }
}
