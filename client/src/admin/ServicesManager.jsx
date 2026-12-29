import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Save, X, Briefcase, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';
import { getServices, createService, updateService, deleteService } from '../services/api';
import { DEFAULT_SERVICES } from '../data/defaultServices';

const ICON_OPTIONS = ['Layers', 'Server', 'Bot', 'Terminal', 'GraduationCap', 'Cloud', 'Code2', 'Cpu', 'Globe'];

export default function ServicesManager() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    description: '',
    featuresText: '',
    techStackText: '',
    priceTag: '',
    icon: 'Layers',
    featured: false,
    order: 0,
  });

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const res = await getServices();
      if (res.success && res.services && res.services.length > 0) {
        setServices(res.services);
      } else {
        setServices(DEFAULT_SERVICES);
      }
    } catch {
      setServices(DEFAULT_SERVICES);
      setStatus({ type: 'error', message: 'Database offline — showing default services preview.' });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      subtitle: '',
      description: '',
      featuresText: '',
      techStackText: '',
      priceTag: '',
      icon: 'Layers',
      featured: false,
      order: services.length + 1,
    });
    setEditingId(null);
    setIsCreating(false);
  };

  const handleEdit = (item) => {
    setFormData({
      title: item.title || '',
      subtitle: item.subtitle || '',
      description: item.description || '',
      featuresText: Array.isArray(item.features) ? item.features.join(', ') : '',
      techStackText: Array.isArray(item.techStack) ? item.techStack.join(', ') : '',
      priceTag: item.priceTag || '',
      icon: item.icon || 'Layers',
      featured: Boolean(item.featured),
      order: item.order ?? 0,
    });
    setEditingId(item._id);
    setIsCreating(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.description.trim()) {
      setStatus({ type: 'error', message: 'Title and description are required.' });
      return;
    }

    const payload = {
      title: formData.title.trim(),
      subtitle: formData.subtitle.trim(),
      description: formData.description.trim(),
      features: formData.featuresText
        .split(',')
        .map((f) => f.trim())
        .filter(Boolean),
      techStack: formData.techStackText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      priceTag: formData.priceTag.trim(),
      icon: formData.icon,
      featured: formData.featured,
      order: Number(formData.order) || 0,
    };

    try {
      const isLocalDefault = editingId && String(editingId).startsWith('svc-');
      if (editingId && !isLocalDefault) {
        const res = await updateService(editingId, payload);
        if (res.success) {
          setStatus({ type: 'success', message: 'Service updated successfully!' });
          fetchServices();
          resetForm();
        }
      } else {
        const res = await createService(payload);
        if (res.success) {
          setStatus({ type: 'success', message: isLocalDefault ? 'Service saved to database!' : 'New service added successfully!' });
          fetchServices();
          resetForm();
        }
      }
    } catch (err) {
      setStatus({ type: 'error', message: err.response?.data?.message || 'Action failed' });
    }
  };

  const handleDelete = async (id) => {
    if (String(id).startsWith('svc-')) {
      setServices((prev) => prev.filter((s) => s._id !== id));
      return;
    }
    if (!window.confirm('Delete this service?')) return;
    try {
      const res = await deleteService(id);
      if (res.success) {
        setStatus({ type: 'success', message: 'Service deleted.' });
        fetchServices();
      }
    } catch {
      setStatus({ type: 'error', message: 'Failed to delete service.' });
    }
  };

  const handleSyncDefaultSix = async () => {
    if (!window.confirm('Replace current database services with all 11 MRW Works Studio services?')) return;
    setSyncing(true);
    setStatus({ type: '', message: '' });
    try {
      for (const svc of services) {
        if (svc._id && !String(svc._id).startsWith('svc-')) {
          await deleteService(svc._id);
        }
      }
      for (const def of DEFAULT_SERVICES) {
        const { _id, ...payload } = def;
        await createService(payload);
      }
      await fetchServices();
      setStatus({ type: 'success', message: 'Loaded all 11 MRW Works services into database!' });
    } catch (err) {
      setStatus({ type: 'error', message: err.response?.data?.message || 'Failed to sync default services.' });
    } finally {
      setSyncing(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Briefcase className="w-6 h-6 text-neon-green" />
            Services Manager
          </h1>
          <p className="text-xs text-text-secondary mt-1">
            Add, edit, or remove services, deliverables, and tech stacks displayed on your portfolio.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleSyncDefaultSix}
            disabled={syncing}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-light hover:bg-surface border border-white/10 hover:border-neon-green/40 text-xs font-semibold text-zinc-200 transition-all disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-neon-green ${syncing ? 'animate-spin' : ''}`} />
            <span>{syncing ? 'Syncing...' : 'Load 11 Studio Services'}</span>
          </button>

          {!isCreating && (
            <button
              onClick={() => {
                resetForm();
                setIsCreating(true);
              }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-neon-green text-black font-bold text-xs shadow-[0_0_20px_rgba(0,230,118,0.4)] hover:bg-neon-emerald transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Add Service</span>
            </button>
          )}
        </div>
      </div>

      {status.message && (
        <div
          className={`p-4 rounded-xl flex items-center gap-3 text-sm ${
            status.type === 'success'
              ? 'bg-emerald-950/60 border border-emerald-500/40 text-emerald-300'
              : 'bg-red-950/60 border border-red-500/40 text-red-300'
          }`}
        >
          {status.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 text-neon-green shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
          )}
          <span>{status.message}</span>
        </div>
      )}

      {isCreating && (
        <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 border border-neon-green/30 space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <h2 className="text-lg font-bold text-white">
              {editingId ? 'Edit Service' : 'New Service'}
            </h2>
            <button type="button" onClick={resetForm} className="p-1.5 text-text-muted hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs text-text-muted">Service Title *</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. Full-Stack Web Development"
                className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-text-muted">Category / Subtitle</label>
              <input
                type="text"
                value={formData.subtitle}
                onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                placeholder="e.g. 01 • End-to-End Web Engineering"
                className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs text-text-muted">Description *</label>
            <textarea
              rows="3"
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe what you deliver in this service..."
              className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl p-3 text-xs text-white focus:outline-none resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs text-text-muted">Key Deliverables (comma-separated)</label>
              <input
                type="text"
                value={formData.featuresText}
                onChange={(e) => setFormData({ ...formData, featuresText: e.target.value })}
                placeholder="REST APIs, Responsive UI, Database Design, Cloud Deployment"
                className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-text-muted">Technology Stack (comma-separated)</label>
              <input
                type="text"
                value={formData.techStackText}
                onChange={(e) => setFormData({ ...formData, techStackText: e.target.value })}
                placeholder="React.js, Node.js, Express.js, MongoDB, Python"
                className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end">
            <div className="space-y-1">
              <label className="text-xs text-text-muted">Price / Scope Tag</label>
              <input
                type="text"
                value={formData.priceTag}
                onChange={(e) => setFormData({ ...formData, priceTag: e.target.value })}
                placeholder="e.g. Custom Scope"
                className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-text-muted">Icon</label>
              <select
                value={formData.icon}
                onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
              >
                {ICON_OPTIONS.map((ic) => (
                  <option key={ic} value={ic}>{ic}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs text-text-muted">Display Order</label>
              <input
                type="number"
                value={formData.order}
                onChange={(e) => setFormData({ ...formData, order: Number(e.target.value) || 0 })}
                className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
              />
            </div>

            <label className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-surface-light border border-white/10 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                className="accent-neon-green"
              />
              <span className="text-xs text-white">Featured</span>
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={resetForm}
              className="px-4 py-2 rounded-xl bg-surface-light text-xs text-text-secondary hover:text-white border border-white/10"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 px-5 py-2 rounded-xl bg-neon-green text-black font-bold text-xs hover:bg-neon-emerald"
            >
              <Save className="w-4 h-4" />
              <span>{editingId ? 'Update Service' : 'Create Service'}</span>
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="py-12 flex justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-neon-green" />
        </div>
      ) : services.length === 0 ? (
        <div className="glass-card rounded-2xl p-10 text-center border border-white/10 text-sm text-text-secondary">
          No services added yet. Click &quot;Load 11 Studio Services&quot; or &quot;Add Service&quot;.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {services.map((svc) => (
            <div
              key={svc._id}
              className="glass-card rounded-2xl p-5 border border-white/10 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    {svc.subtitle && (
                      <span className="text-[10px] font-mono uppercase tracking-wider text-neon-green block">
                        {svc.subtitle}
                      </span>
                    )}
                    <h3 className="text-base font-bold text-white">{svc.title}</h3>
                  </div>
                  {svc.priceTag && (
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-zinc-300 shrink-0">
                      {svc.priceTag}
                    </span>
                  )}
                </div>

                <p className="text-xs text-text-secondary leading-relaxed">{svc.description}</p>

                {svc.techStack && svc.techStack.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {svc.techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.04] border border-white/10 text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-white/10">
                <button
                  onClick={() => handleEdit(svc)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-light hover:bg-surface border border-white/10 text-xs text-white"
                >
                  <Edit2 className="w-3.5 h-3.5 text-neon-green" />
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => handleDelete(svc._id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-950/40 hover:bg-red-950/70 border border-red-500/30 text-xs text-red-300"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
