import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Plus, Search, Edit2, Trash2, Eye, EyeOff, Star, Loader2,
  Filter, AlertTriangle
} from 'lucide-react';
import api from '../../lib/axios';
import LoadingSpinner from '../../components/LoadingSpinner';

const PLACEHOLDER = 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=400&q=80';

const VendorTable = () => {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQ, setSearchQ] = useState('');
  const [deleteId, setDeleteId] = useState(null);
  const [togglingId, setTogglingId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchVendors();
  }, []);

  const fetchVendors = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/vendors');
      setVendors(res.data.data);
    } catch (err) {
      console.error('Failed to fetch vendors:', err);
    } finally {
      setLoading(false);
    }
  };

  const toggleHidden = async (vendor) => {
    setTogglingId(vendor._id);
    try {
      await api.put(`/vendors/${vendor._id}`, { isHidden: !vendor.isHidden });
      setVendors((prev) =>
        prev.map((v) => v._id === vendor._id ? { ...v, isHidden: !v.isHidden } : v)
      );
    } catch (err) {
      console.error('Toggle failed:', err);
    } finally {
      setTogglingId(null);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/vendors/${id}`);
      setVendors((prev) => prev.filter((v) => v._id !== id));
      setDeleteId(null);
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  const filtered = vendors.filter((v) =>
    v.businessName.toLowerCase().includes(searchQ.toLowerCase()) ||
    v.category.toLowerCase().includes(searchQ.toLowerCase()) ||
    v.location.toLowerCase().includes(searchQ.toLowerCase())
  );

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="section-eyebrow mb-1">Admin</p>
          <h1 className="text-3xl font-bold" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-text-primary)' }}>
            Manage Vendors
          </h1>
          <div className="gold-divider w-16 mt-3" />
        </div>
        <Link
          to="/admin/vendors/new"
          className="btn-gold px-5 py-3 rounded-xl text-sm flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Vendor
        </Link>
      </div>

      {/* Search */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border mb-6 flex items-center gap-3"
           style={{ borderColor: 'var(--color-parchment)' }}>
        <Search className="w-5 h-5 flex-shrink-0" style={{ color: 'var(--color-text-muted)' }} />
        <input
          type="text"
          placeholder="Search by name, category, or location..."
          value={searchQ}
          onChange={(e) => setSearchQ(e.target.value)}
          className="flex-1 outline-none text-sm bg-transparent"
          style={{ color: 'var(--color-text-primary)', fontFamily: 'var(--font-sans)' }}
        />
        <span className="text-xs px-3 py-1 rounded-full" style={{ background: 'var(--color-gold-pale)', color: 'var(--color-gold-dark)' }}>
          {filtered.length} vendor{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex justify-center py-16">
          <LoadingSpinner message="Loading vendors..." />
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border" style={{ borderColor: 'var(--color-parchment)' }}>
          <Search className="w-12 h-12 mx-auto mb-3 opacity-30" style={{ color: 'var(--color-gold)' }} />
          <p style={{ color: 'var(--color-text-muted)' }}>No vendors found.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border overflow-hidden" style={{ borderColor: 'var(--color-parchment)' }}>
          {/* Mobile cards */}
          <div className="block lg:hidden divide-y" style={{ borderColor: 'var(--color-parchment)' }}>
            {filtered.map((v) => (
              <div key={v._id} className="p-4 flex gap-4">
                <img
                  src={v.coverImage || PLACEHOLDER}
                  alt={v.businessName}
                  className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
                  onError={(e) => { e.target.src = PLACEHOLDER; }}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-semibold text-sm truncate" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-text-primary)' }}>
                      {v.businessName}
                    </h3>
                    <div className="flex gap-1">
                      {v.isFeatured && <span className="badge-featured">★</span>}
                      {v.isHidden && <span className="badge-hidden">Hidden</span>}
                    </div>
                  </div>
                  <p className="text-xs mb-2" style={{ color: 'var(--color-text-muted)' }}>{v.category} · {v.location}</p>
                  <div className="flex gap-2">
                    <button onClick={() => navigate(`/admin/vendors/edit/${v._id}`)}
                            className="text-xs px-3 py-1.5 rounded-lg font-medium"
                            style={{ background: 'var(--color-gold-pale)', color: 'var(--color-gold-dark)' }}>
                      Edit
                    </button>
                    <button onClick={() => toggleHidden(v)} disabled={togglingId === v._id}
                            className="text-xs px-3 py-1.5 rounded-lg font-medium"
                            style={{ background: v.isHidden ? '#F0FDF4' : '#FEF9C3', color: v.isHidden ? '#15803D' : '#92400E' }}>
                      {togglingId === v._id ? '...' : v.isHidden ? 'Show' : 'Hide'}
                    </button>
                    <button onClick={() => setDeleteId(v._id)}
                            className="text-xs px-3 py-1.5 rounded-lg font-medium"
                            style={{ background: '#FEE2E2', color: '#DC2626' }}>
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop table */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ background: 'var(--color-cream)', borderBottom: `1px solid var(--color-parchment)` }}>
                  {['Vendor', 'Category', 'Location', 'Price', 'Status', 'Views', 'Actions'].map((h) => (
                    <th key={h} className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider"
                        style={{ color: 'var(--color-text-muted)' }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: 'var(--color-cream-dark)' }}>
                {filtered.map((v) => (
                  <tr key={v._id} className="hover:bg-amber-50/30 transition-colors duration-150">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={v.coverImage || PLACEHOLDER}
                          alt={v.businessName}
                          className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
                          onError={(e) => { e.target.src = PLACEHOLDER; }}
                        />
                        <div>
                          <p className="font-semibold text-sm" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-text-primary)' }}>
                            {v.businessName}
                          </p>
                          <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                            ID: {v._id.slice(-6)}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className="text-xs px-3 py-1 rounded-full" style={{ background: 'var(--color-cream-dark)', color: 'var(--color-text-secondary)' }}>
                        {v.category}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                      {v.location}
                    </td>
                    <td className="px-5 py-4 text-sm font-medium" style={{ color: 'var(--color-gold-dark)' }}>
                      LKR {v.startingPrice?.toLocaleString()}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex gap-1.5">
                        {v.isFeatured && <span className="badge-featured">★ Featured</span>}
                        {v.isHidden && <span className="badge-hidden">Hidden</span>}
                        {!v.isFeatured && !v.isHidden && (
                          <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: '#F0FDF4', color: '#15803D' }}>Active</span>
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm" style={{ color: 'var(--color-text-muted)' }}>
                      {v.profileViews?.toLocaleString() || 0}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => navigate(`/admin/vendors/edit/${v._id}`)}
                          title="Edit"
                          className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-200"
                          style={{ background: 'var(--color-gold-pale)', color: 'var(--color-gold-dark)' }}
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => toggleHidden(v)}
                          disabled={togglingId === v._id}
                          title={v.isHidden ? 'Show Vendor' : 'Hide Vendor'}
                          className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-200"
                          style={{ background: v.isHidden ? '#DCFCE7' : '#FEF9C3', color: v.isHidden ? '#15803D' : '#92400E' }}
                        >
                          {togglingId === v._id
                            ? <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            : v.isHidden ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />
                          }
                        </button>
                        <button
                          onClick={() => setDeleteId(v._id)}
                          title="Delete"
                          className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-200"
                          style={{ background: '#FEE2E2', color: '#DC2626' }}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.5)' }}>
          <div className="bg-white rounded-2xl p-8 max-w-sm w-full shadow-2xl">
            <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5" style={{ background: '#FEE2E2' }}>
              <AlertTriangle className="w-7 h-7" style={{ color: '#DC2626' }} />
            </div>
            <h3 className="text-xl font-bold text-center mb-2" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-text-primary)' }}>
              Delete Vendor?
            </h3>
            <p className="text-sm text-center mb-6" style={{ color: 'var(--color-text-muted)' }}>
              This action cannot be undone. The vendor and all its data will be permanently removed.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => handleDelete(deleteId)}
                className="flex-1 py-3 rounded-xl text-sm font-semibold text-white transition-colors duration-200"
                style={{ background: '#DC2626' }}
              >
                Yes, Delete
              </button>
              <button
                onClick={() => setDeleteId(null)}
                className="flex-1 py-3 rounded-xl text-sm font-medium border transition-colors duration-200"
                style={{ borderColor: 'var(--color-parchment)', color: 'var(--color-text-muted)' }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VendorTable;
