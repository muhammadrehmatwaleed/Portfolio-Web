import React, { useState, useEffect } from 'react';
import { Sparkles, Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';
import { getTestimonials } from '../services/api';
import Tilt3DCard from '../components/3d/Tilt3DCard';
import Text3D from '../components/3d/Text3D';

const FALLBACK_TESTIMONIALS = [
  {
    _id: '1',
    name: 'Alex Vance',
    role: 'Tech Lead',
    company: 'OmniDigital Labs',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    content: 'Muhammad Rehmat Waleed is an outstanding full-stack engineer. He delivered our complex MERN platform ahead of schedule with immaculate UI polish and seamless AI capabilities.',
    rating: 5,
  },
  {
    _id: '2',
    name: 'Sophia Martinez',
    role: 'Product Manager',
    company: 'Apex Cloud Solutions',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
    content: 'Working with Rehmat was effortlessly smooth. His eye for neon aesthetics, clean code architecture, and proactive communication makes him an immediate asset to any engineering team.',
    rating: 5,
  },
  {
    _id: '3',
    name: 'David Chen',
    role: 'Founder & CEO',
    company: 'Veloce AI',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    content: 'The Gemini AI chatbot and custom dashboard he built for us converted visitors at double our previous rate. Highly recommended for any serious MERN stack or AI integration project!',
    rating: 5,
  },
];

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await getTestimonials();
        if (res.success && res.testimonials && res.testimonials.length > 0) {
          setTestimonials(res.testimonials);
        } else {
          setTestimonials(FALLBACK_TESTIMONIALS);
        }
      } catch (error) {
        setTestimonials(FALLBACK_TESTIMONIALS);
      }
    };

    fetchReviews();
  }, []);

  return (
    <section id="testimonials" className="relative py-28 bg-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Section Header */}
        <div className="max-w-3xl mb-14 space-y-3">
          <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.22em] text-zinc-400">
            <span className="text-neon-green font-semibold">05</span>
            <span className="w-8 h-[1px] bg-white/15" />
            <span>Endorsements</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            <Text3D variant="flip">Client &amp; Team</Text3D>{' '}
            <Text3D variant="holo">Feedback</Text3D>
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg max-w-2xl">
            Notes from founders, product managers, and engineering leads I&apos;ve collaborated with.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <motion.div
              key={item._id || idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="h-full"
            >
              <Tilt3DCard maxTilt={10} className="glass-card rounded-3xl p-8 border border-white/10 hover:border-neon-green/40 flex flex-col justify-between relative group shadow-[0_18px_45px_rgba(0,0,0,0.45)]">
                <div style={{ transform: 'translateZ(20px)' }} className="space-y-4">
                  {/* Rating Stars & Quote Icon */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      {[...Array(item.rating || 5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-neon-green text-neon-green" />
                      ))}
                    </div>
                    <Quote className="w-6 h-6 text-neon-green/30 group-hover:text-neon-green transition-colors" />
                  </div>

                  <p className="text-text-secondary text-sm leading-relaxed italic">
                    &quot;{item.content}&quot;
                  </p>
                </div>

                {/* Author Footer */}
                <div style={{ transform: 'translateZ(24px)' }} className="flex items-center gap-3.5 pt-6 border-t border-white/10 mt-6">
                  <img
                    src={item.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
                    alt={item.name}
                    className="w-11 h-11 rounded-full object-cover border border-neon-green/40 shadow-[0_0_10px_rgba(0,230,118,0.2)]"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80';
                    }}
                  />
                  <div>
                    <h4 className="text-sm font-bold text-white group-hover:text-neon-green transition-colors">
                      {item.name}
                    </h4>
                    <p className="text-xs text-text-muted">
                      {item.role} {item.company ? `• ${item.company}` : ''}
                    </p>
                  </div>
                </div>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
