import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, FolderKanban, MessageSquare, Briefcase, LogOut, ExternalLink, Menu, X } from 'lucide-react';
import Logo from '../components/Logo';
import { useAuth } from '../context/AuthContext';
import ProfileManager from './ProfileManager';
import ProjectsManager from './ProjectsManager';
import ServicesManager from './ServicesManager';
import MessagesInbox from './MessagesInbox';
import { getMessages } from '../services/api';

export default function AdminLayout() {
  const [activeTab, setActiveTab] = useState('profile');
  const [unreadCount, setUnreadCount] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { adminUser, logout, isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      navigate('/admin/login');
    }
  }, [isAuthenticated, loading, navigate]);

  useEffect(() => {
    const fetchUnread = async () => {
      try {
        const res = await getMessages();
        if (res.success) {
          setUnreadCount(res.unreadCount || 0);
        }
      } catch (err) {
        // Ignored in background
      }
    };

    if (isAuthenticated) {
      fetchUnread();
    }
  }, [isAuthenticated, activeTab]);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center text-neon-green">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-neon-green" />
      </div>
    );
  }

  const navItems = [
    { id: 'profile', label: 'Profile & Bio', icon: User },
    { id: 'projects', label: 'Projects Manager', icon: FolderKanban },
    { id: 'services', label: 'Services Manager', icon: Briefcase },
    { id: 'messages', label: 'Messages Inbox', icon: MessageSquare, badge: unreadCount },
  ];

  return (
    <div className="min-h-screen bg-background text-text-primary flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-surface border-r border-white/10 flex flex-col shrink-0">
        {/* Sidebar Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <Logo isLink={false} />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-text-secondary hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Admin Tag */}
        <div className="px-6 py-4 border-b border-white/5 bg-surface-light/40 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
            <span className="text-xs font-mono text-neon-green truncate max-w-[140px]">
              {adminUser?.email || 'admin@mrw-works.com'}
            </span>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950/60 text-emerald-400 border border-emerald-500/30">
            Admin
          </span>
        </div>

        {/* Navigation Items */}
        <nav
          className={`flex-1 p-4 space-y-1.5 ${
            mobileMenuOpen ? 'block' : 'hidden md:block'
          }`}
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-neon-green/10 text-neon-green border border-neon-green/40 shadow-[0_0_15px_rgba(0,230,118,0.15)] font-semibold'
                    : 'text-text-secondary hover:text-white hover:bg-surface-light'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </div>
                {item.badge > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-neon-green text-black text-[10px] font-bold">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer Actions */}
        <div className={`p-4 border-t border-white/10 space-y-2 ${mobileMenuOpen ? 'block' : 'hidden md:block'}`}>
          <Link
            to="/"
            target="_blank"
            className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-text-secondary hover:text-white bg-surface-light border border-white/5 hover:border-white/20 transition-all"
          >
            <ExternalLink className="w-3.5 h-3.5 text-neon-green" />
            <span>View Live Portfolio</span>
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-red-400 hover:text-red-300 hover:bg-red-950/30 border border-transparent hover:border-red-500/30 transition-all"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Admin Workspace Area */}
      <main className="flex-1 bg-background overflow-y-auto p-6 sm:p-10 max-h-screen">
        <div className="max-w-6xl mx-auto space-y-8">
          {activeTab === 'profile' && <ProfileManager />}
          {activeTab === 'projects' && <ProjectsManager />}
          {activeTab === 'services' && <ServicesManager />}
          {activeTab === 'messages' && <MessagesInbox />}
        </div>
      </main>
    </div>
  );
}
