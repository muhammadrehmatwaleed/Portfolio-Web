# MRW Works — High-End MERN Stack & AI Portfolio Website
**Brand**: MRW Works  
**Developer**: Muhammad Rehmat Waleed  
**Tagline**: *Ideas Into Digital Reality*  
**Architecture**: 100% Free Tier (Vercel Serverless + React Vite + MongoDB Atlas + Cloudinary + Google Gemini AI)

---

## ⚡ 100% Free-Tier Architecture Overview

This portfolio is engineered specifically to run entirely on **100% Free-Tier** services without requiring any paid subscriptions:

| Service / Layer | Technology | Free Tier Provision | Notes |
| :--- | :--- | :--- | :--- |
| **Frontend & Backend** | **Vercel Hobby Plan** | 100GB Bandwidth / Serverless | Single-repo deployment (Vite SPA + `/api` Serverless Functions) |
| **Database** | **MongoDB Atlas (M0)** | 512 MB Storage Free | Cached Mongoose connection across serverless invocations |
| **AI Chatbot** | **Google Gemini API** | 15 RPM / 1M Tokens/day Free | `gemini-1.5-flash` via `@google/generative-ai` with system persona |
| **Media & Images** | **Cloudinary Free Tier** | 25 GB Storage / Bandwidth | Direct in-memory buffer upload (no local disk dependency) |
| **Authentication** | **Self-Contained JWT** | Free / No 3rd-party auth cost | `jsonwebtoken` + `bcryptjs` for single-admin dashboard |

---

## 🚀 Key Features

1. **Recruiter-Ready Visual Identity**:
   - Ultra-modern dark aesthetic (`#000000`/`#0A0A0A`) with vivid neon green accents (`#00E676`/`#22C55E`).
   - Signature glowing neon ring around Muhammad Rehmat Waleed's profile portrait.
   - Glassmorphic backdrop cards, micro-interactions, and custom typography (Space Grotesk & Inter).
2. **Dynamic Public Landing Sections**:
   - **Hero Section**: Dynamic typewriter role banner, instant "Hire Me" & "Download CV" CTAs, glowing availability status.
   - **About Me**: Animated statistics counters (Projects, Experience, Technologies, Happy Clients), engineering pillars.
   - **Skills Matrix**: Categorized cards for Frontend, Backend, AI Integration, and DevOps.
   - **Projects Showcase**: Filterable category tabs, modal detail view, GitHub repository links, and live demo buttons.
   - **Experience Timeline**: Vertical glowing timeline of career milestones and tech highlights.
   - **Testimonials**: Glassmorphic client recommendation cards with star ratings.
   - **Interactive Contact Form**: Direct submissions saved directly to MongoDB Atlas.
3. **Google Gemini AI Assistant ("MRW Assistant")**:
   - Floating neon chat widget powered by Google Gemini 1.5 Flash.
   - Grounded with dynamic context about Rehmat's skills, featured projects, and contact info.
   - Guarded with token limits and fallback responses.
4. **Full Admin Control Center (`/admin`)**:
   - **Profile Manager**: Edit bio, tagline, availability status, stats, social links, and upload avatars to Cloudinary.
   - **Projects Manager**: Full CRUD for projects with category picker, tag pills, featured highlights, and Cloudinary image uploads.
   - **Testimonials Manager**: Add, edit, or remove client reviews.
   - **Messages Inbox**: View, manage, and reply to recruiter contact messages.

---

## 📁 Repository Structure

```
Portfolio-Web/
├── api/                       # Vercel Serverless Functions (Backend)
│   ├── auth/
│   │   ├── login.js           # Admin login with JWT
│   │   └── me.js              # Token verification
│   ├── lib/
│   │   ├── auth.js            # JWT & bcrypt helpers
│   │   ├── cloudinary.js      # In-memory image upload stream
│   │   └── db.js              # Cached MongoDB connection pool
│   ├── models/
│   │   ├── Message.js         # Contact submissions schema
│   │   ├── Profile.js         # Profile & site content schema
│   │   ├── Project.js         # Projects schema
│   │   ├── Testimonial.js     # Reviews schema
│   │   └── User.js            # Admin user schema
│   ├── chat.js                # Google Gemini 1.5 Flash AI Assistant
│   ├── messages/              # Messages endpoints
│   ├── profile.js             # Public & admin profile endpoint
│   ├── projects/              # Projects CRUD endpoints
│   ├── seed.js                # Database initialization endpoint
│   ├── testimonials/          # Testimonials CRUD endpoints
│   └── upload.js              # Cloudinary upload endpoint
├── client/                    # React (Vite) Single Page App (Frontend)
│   ├── public/
│   │   ├── favicon.svg        # MRW glowing brand favicon
│   │   ├── mrw-hero.jpg       # Brand graphic portrait
│   │   └── resume.pdf         # CV download file
│   ├── src/
│   │   ├── admin/             # Admin dashboard pages
│   │   ├── components/        # Navbar, Footer, Logo, AIChatbot, BackgroundGlow
│   │   ├── context/           # AuthContext
│   │   ├── pages/             # Home.jsx
│   │   ├── sections/          # Hero, About, Skills, Projects, Experience, Testimonials, Contact
│   │   ├── services/          # api.js Axios client
│   │   ├── App.jsx            # Router configuration
│   │   ├── index.css          # Tailwind & Neon CSS tokens
│   │   └── main.jsx           # React DOM root
│   ├── index.html             # SEO meta tags & fonts
│   ├── tailwind.config.js     # Custom neon green theme
│   └── vite.config.js         # Vite configuration & /api proxy
├── scripts/
│   └── seed.js                # CLI database seed script
├── .env.example               # Environment template
├── package.json               # Root dependencies & scripts
├── vercel.json                # Single-project Vercel routing
└── README.md                  # Complete documentation
```

---

## 🛠️ Step-by-Step Setup Guide (100% Free)

### 1. Prerequisites (All Free)
- **Node.js**: v18 or higher.
- **MongoDB Atlas**: Create a free M0 cluster at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas).
- **Google AI Studio**: Get a free Gemini API Key at [aistudio.google.com](https://aistudio.google.com/).
- **Cloudinary**: Create a free account (25GB storage/bandwidth) at [cloudinary.com](https://cloudinary.com/).

### 2. Clone & Install Dependencies

```bash
# In the project root directory
npm install

# In the client directory
cd client
npm install
cd ..
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory (refer to `.env.example`):

```env
# MongoDB Atlas Free M0 Cluster URI
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/mrw_portfolio?retryWrites=true&w=majority

# Admin Authentication
JWT_SECRET=your_super_secret_jwt_key_2026_change_in_production
ADMIN_EMAIL=admin@mrw-works.com
ADMIN_PASSWORD=AdminSecurePassword123!

# Google Gemini API Key (100% Free Tier)
GEMINI_API_KEY=your_gemini_api_key_from_google_ai_studio

# Cloudinary Free Tier (for Image Uploads)
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

### 4. Seed Initial Data

Run the seed script to create the initial admin user, profile details, projects, and testimonials:

```bash
npm run seed
```

### 5. Local Development

Run the frontend and backend locally:

```bash
# Option A: Standard Vite Dev Server
npm run dev

# Option B: Vercel Dev (Simulates live serverless environment)
npx vercel dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

---

## 🌐 Deploy to Vercel (Single Project - 100% Free Hobby Plan)

Deploying the entire full-stack application (frontend + serverless API routes) takes under 2 minutes:

1. Push your repository to **GitHub**.
2. Go to [vercel.com](https://vercel.com/) and click **"Add New Project"**.
3. Import your GitHub repository.
4. Set the **Framework Preset** to `Vite`.
5. Under **Environment Variables**, add the variables from your `.env`:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `ADMIN_EMAIL`
   - `ADMIN_PASSWORD`
   - `GEMINI_API_KEY`
   - `CLOUDINARY_CLOUD_NAME`
   - `CLOUDINARY_API_KEY`
   - `CLOUDINARY_API_SECRET`
6. Click **Deploy**.

Vercel will build the React SPA in `/client/dist` and automatically route all `/api/*` endpoints to serverless functions!

---

## 🔒 Accessing the Admin Dashboard

- Navigate to `/admin` or `/admin/login` on your deployed domain (e.g. `https://your-portfolio.vercel.app/admin/login`).
- Log in with the credentials defined in your `ADMIN_EMAIL` and `ADMIN_PASSWORD`.
- Update profile details, upload new project images, review contact messages, and change your bio in real-time without redeploying code.

---

## 💡 Free Tier Limits & Best Practices

- **Vercel Hobby Serverless**: Functions have a ~10-second execution limit. The Gemini AI endpoint is configured with prompt size caps and an 8-second timeout fallback.
- **MongoDB Atlas M0**: 512MB storage is more than sufficient for thousands of projects, messages, and reviews. The cached connection handler (`/api/lib/db.js`) prevents connection limits from being exceeded.
- **Google Gemini AI**: Free tier provides 15 requests per minute, which is ideal for visitor portfolio questions.
- **Cloudinary**: 25GB free monthly bandwidth and storage ensures your project images and hero photos load with instant CDN caching.

---

*Designed & Developed for **Muhammad Rehmat Waleed** | Brand: **MRW Works** | 2026*
