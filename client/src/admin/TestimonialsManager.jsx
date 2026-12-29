import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Save, X, Star, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';
import { getTestimonials, createTestimonial, updateTestimonial, deleteTestimonial } from '../services/api';

export default function TestimonialsManager() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const [formData, setFormData] = useState({
    name: '',
    role: '',
    company: '',
    avatar: '',
    content: '',
    rating: 5,
  });

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      const res = await getTestimonials();
      if (res.success && res.testimonials) {
        setTestimonials(res.testimonials);
      }
    } catch (err) {
      setStatus({ type: 'error', message: 'Failed to load reviews' });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      role: '',
      company: '',
      avatar: '',
      content: '',
      rating: 5,
    });
    setEditingId(null);
    setIsCreating(false);
  };

  const handleEdit = (item) => {
    setFormData({
      name: item.name,
      role: item.role,
      company: item.company || '',
      avatar: item.avatar || '',
      content: item.content,
      rating: item.rating || 5,
    });
    setEditingId(item._id);
    setIsCreating(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.role || !formData.content) {
      setStatus({ type: 'error', message: 'Name, role, and content are required.' });
      return;
    }

    try {
      if (editingId) {
        const res = await updateTestimonial(editingId, formData);
        if (res.success) {
          setStatus({ type: 'success', message: 'Review updated successfully!' });
          fetchTestimonials();
          resetForm();
        }
      } else {
        const res = await createTestimonial(formData);
        if (res.success) {
          setStatus({ type: 'success', message: 'New testimonial added successfully!' });
          fetchTestimonials();
          resetForm();
        }
      }
    } catch (err) {
      setStatus({ type: 'error', message: err.response?.data?.message || 'Action failed' });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this testimonial?')) return;
    try {
      const res = await deleteTestimonial(id);
      if (res.success) {
        setStatus({ type: 'success', message: 'Testimonial deleted.' });
        fetchTestimonials();
      }
    } catch (err) {
      setStatus({ type: 'error', message: 'Failed to delete review.' });
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Star className="w-6 h-6 text-neon-green" />
            Testimonials & Recommendations Manager
          </h1>
          <p className="text-xs text-text-secondary mt-1">
            Manage client reviews and feedback displayed on the public site.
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
            <span>Add Testimonial</span>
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

      {isCreating && (
        <div className="glass-card rounded-2xl p-6 sm:p-8 border border-neon-green/40 space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-neon-green" />
              {editingId ? 'Edit Review' : 'Add New Client Review'}
            </h2>
            <button onClick={resetForm} className="p-1.5 rounded-lg text-text-muted hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1">
                <label className="text-xs text-text-muted">Client Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Alex Vance"
                  className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-text-muted">Role / Position *</label>
                <input
                  type="text"
                  required
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  placeholder="e.g. VP of Engineering"
                  className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-text-muted">Company Name</label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  placeholder="e.g. TechCorp"
                  className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs text-text-muted">Client Avatar Photo URL</label>
                <input
                  type="text"
                  value={formData.avatar}
                  onChange={(e) => setFormData({ ...formData, avatar: e.target.value })}
                  placeholder="https://..."
                  className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-text-muted">Rating (1 to 5 Stars)</label>
                <select
                  value={formData.rating}
                  onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })}
                  className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                >
                  <option value={5}>★★★★★ (5 Stars)</option>
                  <option value={4}>★★★★☆ (4 Stars)</option>
                  <option value={3}>★★★☆☆ (3 Stars)</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs text-text-muted">Testimonial Feedback *</label>
              <textarea
                required
                rows="3"
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                placeholder="What was their experience working with you?"
                className="w-full bg-surface-light border border-white/10 focus:border-neon-green rounded-xl p-3 text-xs text-white focus:outline-none resize-none"
              />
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
                <span>{editingId ? 'Update Review' : 'Save Review'}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Testimonials List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {testimonials.map((item) => (
          <div
            key={item._id}
            className="glass-card rounded-2xl p-5 border border-white/10 flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-neon-green">
                  {[...Array(item.rating || 5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-neon-green" />
                  ))}
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleEdit(item)}
                    className="p-1.5 rounded-lg text-text-secondary hover:text-neon-green hover:bg-white/5"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(item._id)}
                    className="p-1.5 rounded-lg text-text-secondary hover:text-red-400 hover:bg-red-950/30"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <p className="text-xs text-text-secondary italic">"{item.content}"</p>
            </div>

            <div className="flex items-center gap-3 pt-3 border-t border-white/10">
              <div className="w-8 h-8 rounded-full overflow-hidden bg-surface-light border border-white/10 shrink-0">
                <img src={item.avatar || '/mrw-hero.jpg'} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">{item.name}</h4>
                <p className="text-[11px] text-text-muted">{item.role} {item.company ? `(${item.company})` : ''}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
