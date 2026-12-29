import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Save, X, Upload, ExternalLink, Github, Sparkles, FolderKanban, CheckCircle2, AlertCircle } from 'lucide-react';
import { getProjects, createProject, updateProject, deleteProject, uploadImageFile } from '../services/api';

const CATEGORIES = ['Full Stack', 'AI & Integrations', 'Frontend', 'Mobile & API'];

export default function ProjectsManager() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const [formData, setFormData] = useState({
    title: '',
    category: 'Full Stack',
    description: '',
    longDescription: '',
    image: '',
    tags: '',
    githubUrl: '',
    liveUrl: '',
    featured: false,
    order: 0,
  });

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await getProjects();
      if (res.success && res.projects) {
        setProjects(res.projects);
      }
    } catch (err) {
      setStatus({ type: 'error', message: 'Failed to load projects' });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      category: 'Full Stack',
      description: '',
      longDescription: '',
      image: '',
      tags: '',
      githubUrl: '',
      liveUrl: '',
      featured: false,
      order: 0,
    });
    setEditingId(null);
    setIsCreating(false);
  };

  const handleEdit = (project) => {
    setFormData({
      title: project.title,
      category: project.category,
      description: project.description,
      longDescription: project.longDescription || '',
      image: project.image,
      tags: Array.isArray(project.tags) ? project.tags.join(', ') : project.tags,
      githubUrl: project.githubUrl || '',
      liveUrl: project.liveUrl || '',
      featured: project.featured || false,
      order: project.order || 0,
    });
    setEditingId(project._id);
    setIsCreating(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      setUploadingImage(true);
      setStatus({ type: '', message: '' });
      try {
        const res = await uploadImageFile(reader.result, 'mrw_projects');
        if (res.success && res.url) {
          setFormData((prev) => ({ ...prev, image: res.url }));
          setStatus({ type: 'success', message: 'Project image uploaded to Cloudinary!' });
        } else {
          setStatus({ type: 'error', message: res.message || 'Image upload failed' });
        }
      } catch (err) {
        setStatus({
          type: 'error',
          message: err.response?.data?.message || 'Failed to upload to Cloudinary.',
        });
      } finally {
        setUploadingImage(false);
      }
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description || !formData.image) {
      setStatus({ type: 'error', message: 'Title, description, and image are required.' });
      return;
    }

    setStatus({ type: '', message: '' });

    try {
      const payload = {
        ...formData,
        tags: formData.tags.split(',').map((t) => t.trim()).filter(Boolean),
      };

      if (editingId) {
        const res = await updateProject(editingId, payload);
        if (res.success) {
          setStatus({ type: 'success', message: 'Project updated successfully!' });
          fetchProjects();
          resetForm();
        }
      } else {
        const res = await createProject(payload);
        if (res.success) {
          setStatus({ type: 'success', message: 'New project created successfully!' });
          fetchProjects();
          resetForm();
        }
      }
    } catch (err) {
      setStatus({ type: 'error', message: err.response?.data?.message || 'Action failed' });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;

    try {
      const res = await deleteProject(id);
      if (res.success) {
        setStatus({ type: 'success', message: 'Project deleted.' });
        fetchProjects();
      }
    } catch (err) {
      setStatus({ type: 'error', message: 'Failed to delete project.' });
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <FolderKanban className="w-6 h-6 text-neon-green" />
            Projects Showcase Manager
          </h1>
          <p className="text-xs text-text-secondary mt-1">
            Create, edit, and organize projects displayed on your live portfolio.
          </p>
        </div>

        {!isCreating && (
          <button
            onClick={() => {
              resetForm();
              setIsCreating(true);
            }}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-black bg-neon-green hover:bg-neon-emerald shadow-[0_0_15px_rgba(0,230,118,0.3)] transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Project</span>
          </button>
        )}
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

      {/* Project Form (Create / Edit) */}
      {isCreating && (
        <div className="glass-card rounded-2xl p-6 sm:p-8 border border-neon-green/40 shadow-[0_0_30px_rgba(0,230,118,0.1)] space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-neon-green" />
              {editingId ? 'Edit Project' : 'Create New Project'}
            </h2>
            <button
              onClick={resetForm}
              className="p-1.5 rounded-lg text-text-muted hover:text-white hover:bg-white/5"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs text-text-muted">Project Title *</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. AI-Powered SaaS Hub"
                  className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-text-muted">Category *</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs text-text-muted">Short Description (Card View) *</label>
              <textarea
                required
                rows="2"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Brief summary of the application..."
                className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl p-3 text-xs text-white focus:outline-none resize-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-text-muted">Detailed Description (Modal View)</label>
              <textarea
                rows="3"
                value={formData.longDescription}
                onChange={(e) => setFormData({ ...formData, longDescription: e.target.value })}
                placeholder="In-depth architectural details, features and impact..."
                className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl p-3 text-xs text-white focus:outline-none resize-none"
              />
            </div>

            {/* Image Upload & URL */}
            <div className="space-y-2 pt-2">
              <label className="text-xs text-text-muted">Project Image / Thumbnail URL *</label>
              <div className="flex flex-col sm:flex-row items-center gap-3">
                <input
                  type="text"
                  required
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  placeholder="https://images.unsplash.com/... or Cloudinary URL"
                  className="flex-1 w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                />

                <label className="cursor-pointer flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-light hover:bg-surface border border-white/10 text-xs font-semibold text-white transition-all shrink-0">
                  <Upload className="w-3.5 h-3.5 text-neon-green" />
                  <span>{uploadingImage ? 'Uploading...' : 'Upload Image (Cloudinary Free)'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    disabled={uploadingImage}
                    className="hidden"
                  />
                </label>
              </div>
              {formData.image && (
                <div className="w-32 h-20 rounded-lg overflow-hidden border border-white/10 mt-2">
                  <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="space-y-1 sm:col-span-1">
                <label className="text-xs text-text-muted">Tech Tags (comma-separated)</label>
                <input
                  type="text"
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  placeholder="React, Node.js, AI APIs"
                  className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-text-muted">GitHub Repository Link</label>
                <input
                  type="text"
                  value={formData.githubUrl}
                  onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
                  placeholder="https://github.com/..."
                  className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-text-muted">Live Demo Link</label>
                <input
                  type="text"
                  value={formData.liveUrl}
                  onChange={(e) => setFormData({ ...formData, liveUrl: e.target.value })}
                  placeholder="https://your-app.vercel.app"
                  className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center gap-6 pt-2">
              <label className="flex items-center gap-2 cursor-pointer text-xs text-text-primary">
                <input
                  type="checkbox"
                  checked={formData.featured}
                  onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                  className="rounded bg-surface-light border-white/20 text-neon-green focus:ring-0"
                />
                <span>Highlight as Featured Project</span>
              </label>

              <div className="flex items-center gap-2 text-xs text-text-muted">
                <span>Display Order:</span>
                <input
                  type="number"
                  value={formData.order}
                  onChange={(e) => setFormData({ ...formData, order: Number(e.target.value) || 0 })}
                  className="w-16 bg-surface-light border border-white/10 rounded-lg px-2 py-1 text-xs text-white"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
              <button
                type="button"
                onClick={resetForm}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-text-muted hover:text-white bg-surface-light"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex items-center gap-2 px-6 py-2 rounded-xl text-xs font-bold text-black bg-neon-green hover:bg-neon-emerald shadow-[0_0_15px_rgba(0,230,118,0.3)] transition-all"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{editingId ? 'Update Project' : 'Save Project'}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Projects List Table / Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project) => (
          <div
            key={project._id}
            className="glass-card rounded-2xl p-5 border border-white/10 flex flex-col justify-between space-y-4 relative group"
          >
            <div className="flex gap-4">
              <img
                src={project.image}
                alt={project.title}
                className="w-20 h-20 rounded-xl object-cover border border-white/10 shrink-0"
              />
              <div className="space-y-1 flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] px-2 py-0.5 rounded bg-neon-green/10 text-neon-green font-mono">
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 font-mono">
                      ★ Featured
                    </span>
                  )}
                </div>
                <h3 className="text-base font-bold text-white truncate">{project.title}</h3>
                <p className="text-xs text-text-secondary line-clamp-2">{project.description}</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-white/10">
              <div className="flex items-center gap-2">
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noreferrer" className="text-text-muted hover:text-white">
                    <Github className="w-4 h-4" />
                  </a>
                )}
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer" className="text-text-muted hover:text-neon-green">
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleEdit(project)}
                  className="p-2 rounded-lg bg-surface-light text-text-secondary hover:text-neon-green hover:bg-surface border border-white/5 transition-colors"
                  title="Edit Project"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(project._id)}
                  className="p-2 rounded-lg bg-surface-light text-text-secondary hover:text-red-400 hover:bg-red-950/30 border border-white/5 transition-colors"
                  title="Delete Project"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
