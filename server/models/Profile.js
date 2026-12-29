import mongoose from 'mongoose';

const ProfileSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      default: 'Muhammad Rehmat Waleed',
    },
    brandName: {
      type: String,
      default: 'MRW Works',
    },
    tagline: {
      type: String,
      default: 'Ideas Into Digital Reality',
    },
    roles: {
      type: [String],
      default: [
        'MERN Stack Developer',
        'AI Integration Specialist',
        'Full-Stack Web Architect'
      ],
    },
    bio: {
      type: String,
      default: 'Passionate MERN stack engineer and AI systems integrator focused on building high-performance, visually stunning web applications that drive real business impact. Combining modern UI aesthetics with rock-solid scalable architectures.',
    },
    avatarUrl: {
      type: String,
      default: '/mrw-hero.jpg',
    },
    resumeUrl: {
      type: String,
      default: '/resume.pdf',
    },
    resumeData: {
      type: String,
      default: '',
    },
    resumeFileName: {
      type: String,
      default: 'Muhammad_Rehmat_Waleed_CV.pdf',
    },
    availableForHire: {
      type: Boolean,
      default: true,
    },
    availabilityStatusText: {
      type: String,
      default: 'Available for Freelance & Full-time Roles',
    },
    stats: {
      projectsCompleted: { type: Number, default: 24 },
      yearsExperience: { type: Number, default: 3 },
      technologiesMastered: { type: Number, default: 18 },
      happyClients: { type: Number, default: 15 },
    },
    skills: [
      {
        category: { type: String, required: true }, // Frontend, Backend, AI Integration, Tools & DevOps
        items: [
          {
            name: { type: String, required: true },
            level: { type: String, default: 'Advanced' },
            icon: { type: String, default: 'Code' },
          },
        ],
      },
    ],
    experienceTimeline: [
      {
        title: { type: String, required: true },
        company: { type: String, required: true },
        period: { type: String, required: true },
        description: { type: String, required: true },
        technologies: [String],
      },
    ],
    socialLinks: {
      github: { type: String, default: 'https://github.com' },
      linkedin: { type: String, default: 'https://linkedin.com' },
      email: { type: String, default: 'contact@mrw-works.com' },
      whatsapp: { type: String, default: 'https://wa.me/' },
      facebook: { type: String, default: 'https://facebook.com' },
      instagram: { type: String, default: 'https://instagram.com' },
      tiktok: { type: String, default: 'https://tiktok.com' },
      upwork: { type: String, default: 'https://upwork.com' },
      fiverr: { type: String, default: 'https://fiverr.com' },
    },
  },
  { timestamps: true }
);

const existingModel = mongoose.models.Profile;
if (existingModel && !existingModel.schema.path('socialLinks.whatsapp')) {
  delete mongoose.models.Profile;
}

export default mongoose.models.Profile || mongoose.model('Profile', ProfileSchema);
