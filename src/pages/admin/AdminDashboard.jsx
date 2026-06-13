import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Users, Eye, MousePointerClick, MessageCircle, Phone,
  TrendingUp, Plus, BarChart3, ChevronRight
} from 'lucide-react';
import LoadingSpinner from '../../components/LoadingSpinner';
import api from '../../lib/axios';

const StatCard = ({ icon: Icon, label, value, sub, color, bg }) => (
  <div className="bg-white rounded-2xl p-6 shadow-sm border" style={{ borderColor: 'var(--color-parchment)' }}>
    <div className="flex items-start justify-between mb-4">
      <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: bg }}>
        <Icon className="w-6 h-6" style={{ color }} />
      </div>
      <TrendingUp className="w-4 h-4" style={{ color: 'var(--color-gold)' }} />
    </div>
    <p className="text-sm font-medium mb-1" style={{ color: 'var(--color-text-muted)', fontFamily: 'var(--font-sans)' }}>{label}</p>
    <p className="text-3xl font-bold mb-1" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-text-primary)' }}>
      {typeof value === 'number' ? value.toLocaleString() : value}
    </p>
    {sub && <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{sub}</p>}
  </div>
);

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await api.get('/admin/stats');
      setStats(res.data.data);
    } catch (err) {
      console.error('Failed to fetch stats:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <LoadingSpinner message="Loading dashboard..." />
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <p className="section-eyebrow mb-1">Overview</p>
        <h1 className="text-3xl font-bold" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-text-primary)' }}>
          Dashboard
        </h1>
        <div className="gold-divider w-16 mt-3" />
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        <StatCard
          icon={Users}
          label="Total Vendors"
          value={stats?.totalVendors ?? 0}
          sub="Listed in directory"
          color="#C9A84C"
          bg="#F5EDD5"
        />
        <StatCard
          icon={Eye}
          label="Total Profile Views"
          value={stats?.totalViews ?? 0}
          sub="Across all vendors"
          color="#7B9E6B"
          bg="#EEF5EB"
        />
        <StatCard
          icon={MousePointerClick}
          label="Total Lead Clicks"
          value={stats?.totalLeadClicks ?? 0}
          sub="WhatsApp + Call combined"
          color="#8B7355"
          bg="#F0EBE1"
        />
        <StatCard
          icon={MessageCircle}
          label="WhatsApp Clicks"
          value={stats?.totalWhatsappClicks ?? 0}
          sub={`+ ${stats?.totalCallClicks ?? 0} call clicks`}
          color="#25D366"
          bg="#F0FDF4"
        />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <Link
          to="/admin/vendors/new"
          className="bg-white rounded-2xl p-6 border flex items-center gap-4 group hover:border-yellow-300 transition-all duration-200 hover:shadow-md"
          style={{ borderColor: 'var(--color-parchment)' }}
        >
          <div className="w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200"
               style={{ background: 'var(--color-gold-pale)' }}>
            <Plus className="w-6 h-6" style={{ color: 'var(--color-gold)' }} />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-text-primary)' }}>
              Add New Vendor
            </h3>
            <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>Upload vendor profile</p>
          </div>
          <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" style={{ color: 'var(--color-gold)' }} />
        </Link>

        <Link
          to="/admin/vendors"
          className="bg-white rounded-2xl p-6 border flex items-center gap-4 group hover:border-yellow-300 transition-all duration-200 hover:shadow-md"
          style={{ borderColor: 'var(--color-parchment)' }}
        >
          <div className="w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200"
               style={{ background: 'var(--color-cream-dark)' }}>
            <Users className="w-6 h-6" style={{ color: 'var(--color-text-secondary)' }} />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-text-primary)' }}>
              Manage Vendors
            </h3>
            <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>Edit, hide, or delete</p>
          </div>
          <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" style={{ color: 'var(--color-gold)' }} />
        </Link>

        <Link
          to="/admin/analytics"
          className="bg-white rounded-2xl p-6 border flex items-center gap-4 group hover:border-yellow-300 transition-all duration-200 hover:shadow-md"
          style={{ borderColor: 'var(--color-parchment)' }}
        >
          <div className="w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200"
               style={{ background: '#EEF5EB' }}>
            <BarChart3 className="w-6 h-6" style={{ color: '#7B9E6B' }} />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-text-primary)' }}>
              View Analytics
            </h3>
            <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>Per-vendor ROI data</p>
          </div>
          <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" style={{ color: 'var(--color-gold)' }} />
        </Link>
      </div>
    </div>
  );
};

export default AdminDashboard;
