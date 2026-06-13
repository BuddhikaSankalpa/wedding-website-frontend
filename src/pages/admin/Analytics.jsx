import { useState, useEffect } from 'react';
import { Eye, MessageCircle, Phone, TrendingUp, Search, Download } from 'lucide-react';
import api from '../../lib/axios';
import LoadingSpinner from '../../components/LoadingSpinner';

const PLACEHOLDER = 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=400&q=80';

const Analytics = () => {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQ, setSearchQ] = useState('');
  const [sortBy, setSortBy] = useState('profileViews');

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const res = await api.get('/admin/analytics');
      setVendors(res.data.data);
    } catch (err) {
      console.error('Failed to fetch analytics:', err);
    } finally {
      setLoading(false);
    }
  };

  const totals = vendors.reduce(
    (acc, v) => ({
      views: acc.views + (v.profileViews || 0),
      whatsapp: acc.whatsapp + (v.whatsappClicks || 0),
      calls: acc.calls + (v.callClicks || 0),
    }),
    { views: 0, whatsapp: 0, calls: 0 }
  );

  const filtered = vendors
    .filter((v) =>
      v.businessName.toLowerCase().includes(searchQ.toLowerCase()) ||
      v.category.toLowerCase().includes(searchQ.toLowerCase())
    )
    .sort((a, b) => (b[sortBy] || 0) - (a[sortBy] || 0));

  const maxViews = Math.max(...vendors.map((v) => v.profileViews || 0), 1);
  const maxWhatsapp = Math.max(...vendors.map((v) => v.whatsappClicks || 0), 1);
  const maxCalls = Math.max(...vendors.map((v) => v.callClicks || 0), 1);

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <p className="section-eyebrow mb-1">Reports</p>
        <h1 className="text-3xl font-bold" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-text-primary)' }}>
          Analytics & ROI
        </h1>
        <div className="gold-divider w-16 mt-3" />
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
        {[
          { icon: Eye, label: 'Total Profile Views', value: totals.views, color: '#C9A84C', bg: '#F5EDD5' },
          { icon: MessageCircle, label: 'Total WhatsApp Clicks', value: totals.whatsapp, color: '#25D366', bg: '#F0FDF4' },
          { icon: Phone, label: 'Total Call Clicks', value: totals.calls, color: '#8B7355', bg: '#F0EBE1' },
        ].map(({ icon: Icon, label, value, color, bg }) => (
          <div key={label} className="bg-white rounded-2xl p-6 shadow-sm border" style={{ borderColor: 'var(--color-parchment)' }}>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: bg }}>
                <Icon className="w-6 h-6" style={{ color }} />
              </div>
              <div>
                <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>{label}</p>
                <p className="text-2xl font-bold" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-text-primary)' }}>
                  {value.toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border mb-6 flex flex-wrap items-center gap-3"
           style={{ borderColor: 'var(--color-parchment)' }}>
        <div className="flex items-center gap-2 flex-1 min-w-48">
          <Search className="w-4 h-4" style={{ color: 'var(--color-text-muted)' }} />
          <input
            type="text"
            placeholder="Search vendors..."
            value={searchQ}
            onChange={(e) => setSearchQ(e.target.value)}
            className="flex-1 outline-none text-sm bg-transparent"
            style={{ color: 'var(--color-text-primary)' }}
          />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Sort by:</span>
          {[
            { val: 'profileViews', label: 'Views' },
            { val: 'whatsappClicks', label: 'WhatsApp' },
            { val: 'callClicks', label: 'Calls' },
          ].map(({ val, label }) => (
            <button
              key={val}
              onClick={() => setSortBy(val)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200"
              style={{
                background: sortBy === val ? 'var(--color-gold)' : 'var(--color-cream)',
                color: sortBy === val ? '#fff' : 'var(--color-text-secondary)',
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Analytics Table */}
      {loading ? (
        <div className="flex justify-center py-16">
          <LoadingSpinner message="Loading analytics data..." />
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border overflow-hidden" style={{ borderColor: 'var(--color-parchment)' }}>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ background: 'var(--color-cream)', borderBottom: `1px solid var(--color-parchment)` }}>
                  {['Vendor', 'Category', 'Profile Views', 'WhatsApp Clicks', 'Call Clicks', 'Total Leads'].map((h) => (
                    <th key={h} className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider"
                        style={{ color: 'var(--color-text-muted)' }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: 'var(--color-cream-dark)' }}>
                {filtered.map((v, rank) => {
                  const totalLeads = (v.whatsappClicks || 0) + (v.callClicks || 0);
                  return (
                    <tr key={v._id} className="hover:bg-amber-50/30 transition-colors duration-150">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
                               style={{ background: rank < 3 ? 'var(--color-gold)' : 'var(--color-parchment)', color: rank < 3 ? '#fff' : 'var(--color-text-muted)' }}>
                            {rank + 1}
                          </div>
                          <img
                            src={v.coverImage || PLACEHOLDER}
                            alt={v.businessName}
                            className="w-9 h-9 rounded-lg object-cover"
                            onError={(e) => { e.target.src = PLACEHOLDER; }}
                          />
                          <div>
                            <p className="font-semibold text-sm" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-text-primary)' }}>
                              {v.businessName}
                            </p>
                            <p className="text-xs" style={{ color: v.isHidden ? '#DC2626' : '#15803D' }}>
                              {v.isHidden ? '● Hidden' : '● Active'}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-xs px-3 py-1 rounded-full" style={{ background: 'var(--color-cream-dark)', color: 'var(--color-text-secondary)' }}>
                          {v.category}
                        </span>
                      </td>

                      {/* Views bar */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-semibold w-12 text-right" style={{ color: 'var(--color-text-primary)' }}>
                            {(v.profileViews || 0).toLocaleString()}
                          </span>
                          <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: 'var(--color-cream-dark)', minWidth: '80px' }}>
                            <div
                              className="h-full rounded-full transition-all duration-300"
                              style={{ width: `${((v.profileViews || 0) / maxViews) * 100}%`, background: 'var(--color-gold-light)' }}
                            />
                          </div>
                        </div>
                      </td>

                      {/* WhatsApp bar */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-semibold w-12 text-right" style={{ color: '#15803D' }}>
                            {(v.whatsappClicks || 0).toLocaleString()}
                          </span>
                          <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: '#F0FDF4', minWidth: '80px' }}>
                            <div
                              className="h-full rounded-full"
                              style={{ width: `${((v.whatsappClicks || 0) / maxWhatsapp) * 100}%`, background: '#25D366' }}
                            />
                          </div>
                        </div>
                      </td>

                      {/* Call bar */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-semibold w-12 text-right" style={{ color: 'var(--color-gold-dark)' }}>
                            {(v.callClicks || 0).toLocaleString()}
                          </span>
                          <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: 'var(--color-gold-pale)', minWidth: '80px' }}>
                            <div
                              className="h-full rounded-full"
                              style={{ width: `${((v.callClicks || 0) / maxCalls) * 100}%`, background: 'var(--color-gold)' }}
                            />
                          </div>
                        </div>
                      </td>

                      {/* Total leads */}
                      <td className="px-5 py-4">
                        <span className="text-sm font-bold" style={{ color: totalLeads > 0 ? 'var(--color-gold-dark)' : 'var(--color-text-muted)' }}>
                          {totalLeads.toLocaleString()}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-12">
              <TrendingUp className="w-12 h-12 mx-auto mb-3 opacity-30" style={{ color: 'var(--color-gold)' }} />
              <p style={{ color: 'var(--color-text-muted)' }}>No analytics data found.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Analytics;
