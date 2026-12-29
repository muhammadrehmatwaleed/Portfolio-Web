import React, { useState, useEffect } from 'react';
import { MessageSquare, Trash2, Mail, CheckCircle2, Clock, Inbox, RefreshCw, Sparkles } from 'lucide-react';
import { getMessages, toggleMessageRead, deleteMessage } from '../services/api';

export default function MessagesInbox() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState(null);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const res = await getMessages();
      if (res.success && res.messages) {
        setMessages(res.messages);
        if (res.messages.length > 0 && !selectedMessage) {
          setSelectedMessage(res.messages[0]);
        }
      }
    } catch (err) {
      console.error('Failed to load messages', err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleRead = async (msg) => {
    try {
      const newStatus = !msg.isRead;
      await toggleMessageRead(msg._id, newStatus);
      setMessages((prev) =>
        prev.map((m) => (m._id === msg._id ? { ...m, isRead: newStatus } : m))
      );
      if (selectedMessage?._id === msg._id) {
        setSelectedMessage((prev) => ({ ...prev, isRead: newStatus }));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this message permanently?')) return;
    try {
      await deleteMessage(id);
      const remaining = messages.filter((m) => m._id !== id);
      setMessages(remaining);
      if (selectedMessage?._id === id) {
        setSelectedMessage(remaining[0] || null);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <MessageSquare className="w-6 h-6 text-neon-green" />
            Recruiter & Visitor Inbox
          </h1>
          <p className="text-xs text-text-secondary mt-1">
            Review contact form submissions, client project requests, and recruiter inquiries.
          </p>
        </div>

        <button
          onClick={fetchMessages}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-text-secondary hover:text-white bg-surface-light border border-white/10"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Refresh Inbox</span>
        </button>
      </div>

      {messages.length === 0 && !loading ? (
        <div className="glass-card rounded-2xl p-12 text-center space-y-3">
          <Inbox className="w-12 h-12 text-neon-green/40 mx-auto" />
          <h3 className="text-lg font-bold text-white">Your inbox is empty</h3>
          <p className="text-xs text-text-muted">
            New contact submissions from your portfolio will appear right here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Messages List */}
          <div className="lg:col-span-5 space-y-3 max-h-[600px] overflow-y-auto pr-1">
            {messages.map((msg) => {
              const isSelected = selectedMessage?._id === msg._id;

              return (
                <div
                  key={msg._id}
                  onClick={() => setSelectedMessage(msg)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-surface-light border-neon-green/50 shadow-[0_0_15px_rgba(0,230,118,0.15)]'
                      : 'glass-card border-white/5 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2">
                      {!msg.isRead && (
                        <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse shrink-0" />
                      )}
                      <h4 className="text-sm font-bold text-white truncate max-w-[160px]">
                        {msg.name}
                      </h4>
                    </div>
                    <span className="text-[10px] text-text-muted font-mono shrink-0">
                      {new Date(msg.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                    </span>
                  </div>

                  <p className="text-xs font-medium text-text-primary truncate mb-1">
                    {msg.subject || 'General Inquiry'}
                  </p>
                  <p className="text-[11px] text-text-muted line-clamp-2 leading-relaxed">
                    {msg.message}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Right Column: Message Reader */}
          <div className="lg:col-span-7">
            {selectedMessage ? (
              <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/10 space-y-6">
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      {selectedMessage.subject || 'Portfolio Inquiry'}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-text-secondary">
                      <span className="font-semibold text-white">{selectedMessage.name}</span>
                      <span>•</span>
                      <a href={`mailto:${selectedMessage.email}`} className="text-neon-green hover:underline">
                        {selectedMessage.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleToggleRead(selectedMessage)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                        selectedMessage.isRead
                          ? 'bg-surface-light text-text-muted border-white/10'
                          : 'bg-neon-green/10 text-neon-green border-neon-green/30'
                      }`}
                    >
                      {selectedMessage.isRead ? 'Mark Unread' : 'Mark Read'}
                    </button>
                    <button
                      onClick={() => handleDelete(selectedMessage._id)}
                      className="p-2 rounded-lg text-red-400 hover:bg-red-950/40 border border-transparent hover:border-red-500/30"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Message Body */}
                <div className="bg-surface-light/50 border border-white/5 rounded-2xl p-5">
                  <p className="text-sm text-text-primary leading-relaxed whitespace-pre-wrap">
                    {selectedMessage.message}
                  </p>
                </div>

                {/* Quick Reply Action */}
                <div className="pt-2">
                  <a
                    href={`mailto:${selectedMessage.email}?subject=Re: ${encodeURIComponent(selectedMessage.subject || 'MRW Works Inquiry')}`}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold text-black bg-neon-green hover:bg-neon-emerald shadow-[0_0_15px_rgba(0,230,118,0.3)] transition-all"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Reply via Email Client</span>
                  </a>
                </div>
              </div>
            ) : (
              <div className="glass-card rounded-2xl p-12 text-center text-text-muted text-sm">
                Select a message on the left to read details.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
