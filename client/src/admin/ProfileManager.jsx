import React, { useState, useEffect } from 'react';
import { Save, Upload, CheckCircle2, AlertCircle, User, Image, Link2, BarChart2, FileText, ExternalLink } from 'lucide-react';
import { getProfile, updateProfile, uploadImageFile, uploadResumeFile } from '../services/api';

const EMPTY_PROFILE = {
  name: 'Muhammad Rehmat Waleed',
  brandName: 'MRW Works',
  tagline: 'Ideas Into Digital Reality',
  bio: '',
  avatarUrl: '/mrw-hero.jpg',
  resumeUrl: '/resume.pdf',
  availabilityStatusText: 'Available for Freelance & Full-time Roles',
  stats: {
    projectsCompleted: 24,
    yearsExperience: 3,
    technologiesMastered: 18,
    happyClients: 15,
  },
  socialLinks: {
    github: '',
    linkedin: '',
    email: '',
    whatsapp: '',
    facebook: '',
    instagram: '',
    tiktok: '',
    upwork: '',
  },
};

export default function ProfileManager() {
  const [profile, setProfile] = useState(EMPTY_PROFILE);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadingResume, setUploadingResume] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await getProfile();
      if (res.success && res.profile) {
        setProfile({
          ...EMPTY_PROFILE,
          ...res.profile,
          stats: { ...EMPTY_PROFILE.stats, ...res.profile.stats },
          socialLinks: { ...EMPTY_PROFILE.socialLinks, ...res.profile.socialLinks },
        });
      }
    } catch (err) {
      setStatus({ type: 'error', message: 'Failed to load profile data from database.' });
    } finally {
      setLoading(false);
    }
  };

  const handleTextChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleStatChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({
      ...prev,
      stats: {
        ...prev.stats,
        [name]: Number(value) || 0,
      },
    }));
  };

  const handleSocialChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({
      ...prev,
      socialLinks: {
        ...prev.socialLinks,
        [name]: value,
      },
    }));
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Convert file to base64
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      setUploadingImage(true);
      setStatus({ type: '', message: '' });
      try {
        const res = await uploadImageFile(reader.result, 'mrw_avatar');
        if (res.success && res.url) {
          setProfile((prev) => ({ ...prev, avatarUrl: res.url }));
          setStatus({ type: 'success', message: 'Image uploaded to Cloudinary successfully!' });
        } else {
          setStatus({ type: 'error', message: res.message || 'Image upload failed' });
        }
      } catch (err) {
        setStatus({
          type: 'error',
          message: err.response?.data?.message || 'Failed to upload image. Verify Cloudinary credentials.',
        });
      } finally {
        setUploadingImage(false);
      }
    };
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (file.size > 3.2 * 1024 * 1024) {
      setStatus({
        type: 'error',
        message: 'Resume file is too large (max 3.2 MB for serverless upload). Compress the PDF or paste a direct URL.',
      });
      return;
    }

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      setUploadingResume(true);
      setStatus({ type: '', message: '' });
      try {
        // Also attempt Cloudinary backup upload if configured, without blocking MongoDB publish
        let cloudinaryUrl = '';
        try {
          const uploadRes = await uploadResumeFile(reader.result, file.name, 'mrw_resume');
          if (uploadRes?.success && uploadRes.url) {
            cloudinaryUrl = uploadRes.url;
          }
        } catch {
          // Non-fatal: direct MongoDB resumeData serves /api/profile?download=cv reliably
        }

        const updateRes = await updateProfile({
          resumeUrl: '/api/profile?download=cv',
          resumeData: reader.result,
          resumeFileName: file.name,
        });

        if (updateRes?.success) {
          setProfile((prev) => ({
            ...(prev || {}),
            ...(updateRes.profile || {}),
            resumeUrl: '/api/profile?download=cv',
          }));
          setStatus({
            type: 'success',
            message: cloudinaryUrl
              ? 'Resume uploaded and published to your portfolio!'
              : 'Resume saved and published to your portfolio!',
          });
        } else {
          setStatus({ type: 'error', message: updateRes?.message || 'Failed to save resume to profile.' });
        }
      } catch (err) {
        setStatus({
          type: 'error',
          message: err.response?.data?.message || 'Failed to upload resume.',
        });
      } finally {
        setUploadingResume(false);
      }
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus({ type: '', message: '' });

    try {
      const res = await updateProfile(profile);
      if (res.success) {
        setStatus({ type: 'success', message: 'Profile updated successfully!' });
        setProfile(res.profile);
      } else {
        setStatus({ type: 'error', message: res.message || 'Update failed' });
      }
    } catch (err) {
      setStatus({ type: 'error', message: err.response?.data?.message || 'Update failed' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="text-neon-green">Loading profile details...</div>;
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <User className="w-6 h-6 text-neon-green" />
            Profile & Identity Manager
          </h1>
          <p className="text-xs text-text-secondary mt-1">
            Update personal information, avatar, statistics, and social handles reflected across the website.
          </p>
        </div>

        <button
          onClick={handleSubmit}
          disabled={saving}
          className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold text-black bg-neon-green hover:bg-neon-emerald shadow-[0_0_15px_rgba(0,230,118,0.3)] transition-all disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? 'Saving...' : 'Save All Changes'}</span>
        </button>
      </div>

      {status.message && (
        <div
          className={`p-4 rounded-xl flex items-center gap-3 text-sm ${
            status.type === 'success'
              ? 'bg-emerald-950/70 border border-emerald-500/50 text-emerald-300'
              : 'bg-red-950/70 border border-red-500/50 text-red-300'
          }`}
        >
          {status.type === 'success' ? <CheckCircle2 className="w-5 h-5 text-neon-green shrink-0" /> : <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />}
          <span>{status.message}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Profile Picture Card */}
        <div className="glass-card rounded-2xl p-6 border border-white/10 space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
            <Image className="w-4 h-4 text-neon-green" />
            Profile Avatar & Brand Visual
          </h3>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="relative w-28 h-28 rounded-full overflow-hidden border-2 border-neon-green bg-black shrink-0 shadow-[0_0_20px_rgba(0,230,118,0.3)]">
              <img
                src={profile?.avatarUrl || '/mrw-hero.jpg'}
                alt="Profile Avatar"
                className="w-full h-full object-cover"
                onError={(e) => { e.target.src = '/mrw-hero.jpg'; }}
              />
            </div>

            <div className="space-y-3 flex-1 w-full">
              <div className="flex flex-wrap items-center gap-3">
                <label className="cursor-pointer flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-light hover:bg-surface border border-white/10 hover:border-neon-green/40 text-xs font-semibold text-white transition-all">
                  <Upload className="w-3.5 h-3.5 text-neon-green" />
                  <span>{uploadingImage ? 'Uploading...' : 'Upload New Photo (Cloudinary Free)'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    disabled={uploadingImage}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] text-text-muted">Or Direct Image URL / Path:</label>
                <input
                  type="text"
                  name="avatarUrl"
                  value={profile?.avatarUrl || ''}
                  onChange={handleTextChange}
                  className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Basic Brand Details */}
        <div className="glass-card rounded-2xl p-6 border border-white/10 space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
            <User className="w-4 h-4 text-neon-green" />
            General Information & Tagline
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-xs text-text-muted">Full Name</label>
              <input
                type="text"
                name="name"
                value={profile?.name || ''}
                onChange={handleTextChange}
                className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-text-muted">Brand Name</label>
              <input
                type="text"
                name="brandName"
                value={profile?.brandName || ''}
                onChange={handleTextChange}
                className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-text-muted">Tagline</label>
              <input
                type="text"
                name="tagline"
                value={profile?.tagline || ''}
                onChange={handleTextChange}
                className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1 pt-2">
            <label className="text-xs text-text-muted">Biography / Summary</label>
            <textarea
              name="bio"
              rows="4"
              value={profile?.bio || ''}
              onChange={handleTextChange}
              className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl p-3 text-xs text-white focus:outline-none resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="space-y-1">
              <label className="text-xs text-text-muted">Availability Status Text</label>
              <input
                type="text"
                name="availabilityStatusText"
                value={profile?.availabilityStatusText || ''}
                onChange={handleTextChange}
                className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs text-text-muted block">Resume / CV (Upload PDF or Paste URL)</label>
              <div className="flex flex-wrap items-center gap-2">
                <label className="cursor-pointer inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-surface-light hover:bg-surface border border-white/10 hover:border-neon-green/40 text-xs font-semibold text-white transition-all">
                  <FileText className="w-3.5 h-3.5 text-neon-green" />
                  <span>{uploadingResume ? 'Uploading Resume...' : 'Upload Resume (PDF)'}</span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx,application/pdf"
                    onChange={handleResumeUpload}
                    disabled={uploadingResume}
                    className="hidden"
                  />
                </label>

                {profile?.resumeUrl && (
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-neon-green/10 border border-neon-green/30 text-xs font-semibold text-neon-green hover:bg-neon-green hover:text-black transition-all"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>View Current CV</span>
                  </a>
                )}
              </div>
              <input
                type="text"
                name="resumeUrl"
                value={profile?.resumeUrl || ''}
                onChange={handleTextChange}
                placeholder="/resume.pdf or https://..."
                className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Live Counters / Stats */}
        <div className="glass-card rounded-2xl p-6 border border-white/10 space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
            <BarChart2 className="w-4 h-4 text-neon-green" />
            Animated Stats Counters
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="space-y-1">
              <label className="text-xs text-text-muted">Projects Completed</label>
              <input
                type="number"
                name="projectsCompleted"
                value={profile?.stats?.projectsCompleted ?? 28}
                onChange={handleStatChange}
                className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-text-muted">Years of Experience</label>
              <input
                type="number"
                name="yearsExperience"
                value={profile?.stats?.yearsExperience ?? 3}
                onChange={handleStatChange}
                className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-text-muted">Tech Mastered</label>
              <input
                type="number"
                name="technologiesMastered"
                value={profile?.stats?.technologiesMastered ?? 22}
                onChange={handleStatChange}
                className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-text-muted">Happy Clients</label>
              <input
                type="number"
                name="happyClients"
                value={profile?.stats?.happyClients ?? 19}
                onChange={handleStatChange}
                className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="glass-card rounded-2xl p-6 border border-white/10 space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
            <Link2 className="w-4 h-4 text-neon-green" />
            Social & Contact Links
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-xs text-text-muted">GitHub Profile</label>
              <input
                type="text"
                name="github"
                value={profile?.socialLinks?.github || ''}
                onChange={handleSocialChange}
                placeholder="https://github.com/username"
                className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-text-muted">LinkedIn Profile</label>
              <input
                type="text"
                name="linkedin"
                value={profile?.socialLinks?.linkedin || ''}
                onChange={handleSocialChange}
                placeholder="https://linkedin.com/in/username"
                className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-text-muted">Contact Email</label>
              <input
                type="email"
                name="email"
                value={profile?.socialLinks?.email || ''}
                onChange={handleSocialChange}
                placeholder="contact@mrw-works.com"
                className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-text-muted">WhatsApp (Number or wa.me URL)</label>
              <input
                type="text"
                name="whatsapp"
                value={profile?.socialLinks?.whatsapp || ''}
                onChange={handleSocialChange}
                placeholder="https://wa.me/923001234567"
                className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-text-muted">Facebook URL</label>
              <input
                type="text"
                name="facebook"
                value={profile?.socialLinks?.facebook || ''}
                onChange={handleSocialChange}
                placeholder="https://facebook.com/username"
                className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-text-muted">Instagram URL</label>
              <input
                type="text"
                name="instagram"
                value={profile?.socialLinks?.instagram || ''}
                onChange={handleSocialChange}
                placeholder="https://instagram.com/username"
                className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-text-muted">TikTok URL</label>
              <input
                type="text"
                name="tiktok"
                value={profile?.socialLinks?.tiktok || ''}
                onChange={handleSocialChange}
                placeholder="https://tiktok.com/@username"
                className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-text-muted">Upwork URL</label>
              <input
                type="text"
                name="upwork"
                value={profile?.socialLinks?.upwork || ''}
                onChange={handleSocialChange}
                placeholder="https://upwork.com/freelancers/..."
                className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>
          </div>
        </div>

      </form>
    </div>
  );
}
