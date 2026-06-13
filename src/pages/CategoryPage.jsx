import { useState, useEffect, useCallback } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { SlidersHorizontal, X, ChevronDown, Search } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import VendorCard from '../components/VendorCard';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../lib/axios';

const CATEGORIES = ['All', 'Jewelry', 'Hotels', 'Photographers', 'Bride Dressing', 'Poruwa', 'Invitations', 'Cakes', 'Other'];
const SRI_LANKA_LOCATIONS = ['All Locations', 'Colombo', 'Kandy', 'Galle', 'Negombo', 'Matara', 'Kurunegala', 'Anuradhapura', 'Jaffna', 'Trincomalee'];

// ── DYNAMIC CONTENT MAPPING ──
// Map each category to its specific background image and text
const CATEGORY_CONTENT = {
  'All': {
    title: 'All Vendors',
    subtitle: 'Explore our complete directory of wedding professionals.',
    bgImage: '/allBgImage.png' // Make sure you have this image in your public folder
  },
  'Jewelry': {
    title: 'Jewelry',
    subtitle: 'Discover exquisite jewelry collections for your special day.',
    bgImage: '/jewelryBgImage.png'
  },
  'Hotels': {
    title: 'Hotels & Venues',
    subtitle: 'Find the perfect setting for your dream wedding reception.',
    bgImage: '/hotelsBgImage.png'
  },
  'Photographers': {
    title: 'Photographers',
    subtitle: 'Capture every magical moment with top wedding photographers.',
    bgImage: '/photographersBgImage.png'
  },
  'Bride Dressing': {
    title: 'Bride Dressing',
    subtitle: 'Expert makeup artists and stylists for your flawless bridal look.',
    bgImage: '/brideDressingBgImage.png'
  },
  'Poruwa': {
    title: 'Poruwa Ceremonies',
    subtitle: 'Traditional Poruwa decorators and experienced Ashtakas.',
    bgImage: '/poruwaBgImage.png'
  },
  'Invitations': {
    title: 'Invitations',
    subtitle: 'Beautifully crafted wedding cards to invite your loved ones.',
    bgImage: '/invitationsBgImage.png'
  },
  'Cakes': {
    title: 'Wedding Cakes',
    subtitle: 'Delicious and stunning cake designs for your celebration.',
    bgImage: '/cakesBgImage.png'
  },
  'Other': {
    title: 'Other Services',
    subtitle: 'Transport, music bands, dancers, and more wedding essentials.',
    bgImage: '/otherBgImage.png'
  }
};

const CategoryPage = () => {
  const { categoryName } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const [error, setError] = useState('');

  // Filter state
  const [selectedCategory, setSelectedCategory] = useState(categoryName || searchParams.get('category') || 'All');
  const [selectedLocation, setSelectedLocation] = useState(searchParams.get('location') || 'All Locations');
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');

  const fetchVendors = useCallback(async () => {
    setLoading(true);
    try {
      setError('');
      const params = new URLSearchParams();
      if (selectedCategory && selectedCategory !== 'All') params.set('category', selectedCategory);
      if (selectedLocation && selectedLocation !== 'All Locations') params.set('location', selectedLocation);
      if (minPrice) params.set('minPrice', minPrice);
      if (maxPrice) params.set('maxPrice', maxPrice);
      params.set('page', page);
      params.set('limit', 12);

      const res = await api.get(`/vendors?${params.toString()}`);
      setVendors(res.data.data);
      setTotal(res.data.total);
      setPages(res.data.pages);
    } catch (err) {
      console.error('Failed to fetch vendors:', err);
      setError('Unable to load vendors right now. Please make sure the backend API is running.');
    } finally {
      setLoading(false);
    }
  }, [selectedCategory, selectedLocation, minPrice, maxPrice, page]);

  useEffect(() => {
    fetchVendors();
  }, [fetchVendors]);

  useEffect(() => {
    if (categoryName) {
      setSelectedCategory(categoryName);
    }
  }, [categoryName]);

  const handleApplyFilters = () => {
    setPage(1);
    fetchVendors();
    setShowFilters(false);
  };

  const handleClearFilters = () => {
    setSelectedCategory('All');
    setSelectedLocation('All Locations');
    setMinPrice('');
    setMaxPrice('');
    setPage(1);
    setError('');
  };

  // Get the content for the currently selected category (Fallback to 'All' if not found)
  const currentContent = CATEGORY_CONTENT[selectedCategory] || CATEGORY_CONTENT['All'];

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <Navbar />

      {/* ── CATEGORY HERO SECTION ── */}
      <div className="relative pt-48 pb-36 overflow-hidden flex items-center bg-[#1A1A1A]">
        {/* Background Image */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          {/* Dark gradient to ensure text is readable */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10"></div>
          <img
            src={currentContent.bgImage}
            alt={`${currentContent.title} Background`}
            className="w-full h-full object-cover object-center opacity-80 transition-opacity duration-500"
          />
        </div>

        {/* Hero Text */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl fade-in-up">
            <h1 className="text-5xl sm:text-6xl font-medium text-white mb-3 transition-all duration-300" style={{ fontFamily: 'var(--font-serif)' }}>
              {currentContent.title}
            </h1>
            <p className="text-white/80 text-lg font-light tracking-wide mb-2 transition-all duration-300">
              {currentContent.subtitle}
            </p>
            <p className="text-[#C9A84C] text-sm font-medium tracking-wider uppercase">
              {loading ? 'Searching...' : `${total} vendor${total !== 1 ? 's' : ''} found`}
            </p>
          </div>
        </div>
      </div>

      {/* ── FILTER & CATEGORY BAR ── */}
      <div className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Category Pills */}
            <div className="flex gap-2 flex-wrap flex-1 justify-center md:justify-start">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => { setSelectedCategory(cat); setPage(1); }}
                  className="px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 border"
                  style={{
                    background: selectedCategory === cat ? '#C9A84C' : '#FFFFFF',
                    color: selectedCategory === cat ? '#FFFFFF' : '#4B5563',
                    borderColor: selectedCategory === cat ? '#C9A84C' : '#E5E7EB',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Advanced Filters Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium border transition-all duration-200"
              style={{ 
                borderColor: '#C9A84C', 
                color: '#C9A84C', 
                background: showFilters ? '#FDFBF7' : '#FFFFFF' 
              }}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
              <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* ── MAIN CONTENT AREA ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Error Message */}
        {error && (
          <div className="bg-red-50 rounded-xl border border-red-100 px-5 py-4 mb-8 text-center">
            <p className="text-sm font-medium text-red-600">{error}</p>
          </div>
        )}

        {/* Advanced Filters Panel */}
        {showFilters && (
          <div className="bg-white rounded-2xl p-6 mb-10 shadow-sm border border-gray-100 fade-in-up">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-medium text-[#2A2A2A]" style={{ fontFamily: 'var(--font-serif)' }}>
                Advanced Filters
              </h3>
              <button onClick={() => setShowFilters(false)} className="text-gray-400 hover:text-gray-600 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div>
                <label className="block text-xs font-bold mb-2 uppercase tracking-wider text-gray-500">Location</label>
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 text-gray-700 text-sm rounded-lg py-3 px-4 outline-none focus:border-[#C9A84C] transition-colors cursor-pointer"
                >
                  {SRI_LANKA_LOCATIONS.map((l) => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold mb-2 uppercase tracking-wider text-gray-500">Min Price (LKR)</label>
                <input
                  type="number"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  placeholder="e.g. 10000"
                  className="w-full bg-gray-50 border border-gray-200 text-gray-700 text-sm rounded-lg py-3 px-4 outline-none focus:border-[#C9A84C] transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-2 uppercase tracking-wider text-gray-500">Max Price (LKR)</label>
                <input
                  type="number"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  placeholder="e.g. 500000"
                  className="w-full bg-gray-50 border border-gray-200 text-gray-700 text-sm rounded-lg py-3 px-4 outline-none focus:border-[#C9A84C] transition-colors"
                />
              </div>
            </div>
            
            <div className="flex gap-3">
              <button onClick={handleApplyFilters} className="bg-[#C9A84C] hover:bg-[#B5953F] text-white px-8 py-3 rounded-lg text-sm font-medium transition-colors">
                Apply Filters
              </button>
              <button
                onClick={handleClearFilters}
                className="px-8 py-3 rounded-lg text-sm font-medium border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors"
              >
                Clear All
              </button>
            </div>
          </div>
        )}

        {/* Vendor Grid */}
        {loading ? (
          <div className="flex justify-center py-24">
            <LoadingSpinner message="Finding the perfect vendors for you..." />
          </div>
        ) : vendors.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 text-center py-24">
            <Search className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <h3 className="text-2xl font-medium mb-2 text-[#2A2A2A]" style={{ fontFamily: 'var(--font-serif)' }}>
              No Vendors Found
            </h3>
            <p className="text-gray-500 mb-6">Try adjusting your filters or browse all categories.</p>
            <button onClick={handleClearFilters} className="bg-[#C9A84C] hover:bg-[#B5953F] text-white px-8 py-3 rounded-lg text-sm font-medium transition-colors">
              Clear Filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {vendors.map((vendor) => (
                <VendorCard key={vendor._id} vendor={vendor} />
              ))}
            </div>

            {/* Pagination */}
            {pages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-16">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 rounded-lg text-sm font-medium border border-[#C9A84C] text-[#C9A84C] hover:bg-[#FDFBF7] transition-all duration-200 disabled:opacity-40 disabled:hover:bg-transparent"
                >
                  ← Prev
                </button>
                {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className="w-10 h-10 rounded-lg text-sm font-medium transition-all duration-200"
                    style={{
                      background: p === page ? '#C9A84C' : '#FFFFFF',
                      color: p === page ? '#FFFFFF' : '#4B5563',
                      border: `1px solid ${p === page ? '#C9A84C' : '#E5E7EB'}`,
                    }}
                  >
                    {p}
                  </button>
                ))}
                <button
                  onClick={() => setPage((p) => Math.min(pages, p + 1))}
                  disabled={page === pages}
                  className="px-4 py-2 rounded-lg text-sm font-medium border border-[#C9A84C] text-[#C9A84C] hover:bg-[#FDFBF7] transition-all duration-200 disabled:opacity-40 disabled:hover:bg-transparent"
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default CategoryPage;