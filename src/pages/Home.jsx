import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search, MapPin, Diamond, Building2, Camera, 
  Flower2, Cake, Sparkles, ChevronRight, 
  ChevronLeft, Star, ShieldCheck, Award, PhoneCall, Lock, CheckCircle2, ScrollText
} from 'lucide-react';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import VendorCard from '../components/VendorCard';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../lib/axios';

const CATEGORIES = [
  { name: 'Jewelry', icon: Diamond, count: '25+ Vendors' },
  { name: 'Hotels', icon: Building2, count: '40+ Vendors' },
  { name: 'Photographers', icon: Camera, count: '60+ Vendors' },
  { name: 'Bride Dressing', icon: Sparkles, count: '35+ Vendors' },
  { name: 'Poruwa', icon: Flower2, count: '20+ Vendors' },
  { name: 'Invitations', icon: ScrollText, count: '30+ Vendors' },
  { name: 'Cakes', icon: Cake, count: '15+ Vendors' },
  { name: 'Other', icon: Star, count: '50+ Vendors' },
];

const TRUST_BADGES = [
  { icon: ShieldCheck, title: 'Trusted Vendors', desc: 'Verified and reviewed' },
  { icon: Award, title: 'Premium Quality', desc: 'Excellence guaranteed' },
  { icon: PhoneCall, title: 'Easy to Connect', desc: 'Get in touch instantly' },
  { icon: Lock, title: 'Secure & Reliable', desc: 'Your data is safe' },
];

const SRI_LANKA_LOCATIONS = [
  'All Locations', 'Colombo', 'Kandy', 'Galle', 'Negombo', 'Matara',
  'Kurunegala', 'Anuradhapura', 'Jaffna', 'Trincomalee', 'Badulla',
];

const Home = () => {
  const navigate = useNavigate();
  const [searchCategory, setSearchCategory] = useState('');
  const [searchLocation, setSearchLocation] = useState('');
  const [featuredVendors, setFeaturedVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [featuredError, setFeaturedError] = useState('');
  const carouselRef = useRef(null);

  useEffect(() => {
    fetchFeaturedVendors();
  }, []);

  const fetchFeaturedVendors = async () => {
    try {
      setFeaturedError('');
      const res = await api.get('/vendors?featured=true&limit=8');
      setFeaturedVendors(res.data.data);
    } catch (err) {
      console.error('Failed to fetch featured vendors:', err);
      setFeaturedError('We could not load featured vendors right now. Please make sure the backend API is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchCategory) params.set('category', searchCategory);
    if (searchLocation && searchLocation !== 'All Locations') params.set('location', searchLocation);
    navigate(`/search?${params.toString()}`);
  };

  const scrollCarousel = (dir) => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <Navbar />

      {/* ── HERO SECTION ── */}
      <section className="relative pt-24 pb-16 overflow-hidden bg-[#FAF9F6] min-h-[85vh] flex items-center">
        {/* Background Image stretching across the whole screen */}
        <div className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none">
          <div className="absolute inset-0 bg-[#FAF9F6]/30 z-10"></div>
          <img
            src="/heroBgImage.png"
            alt="Wedding Bouquet"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-full py-8 mt-20 lg:mt-19">
            <div className="fade-in-up">
              
              {/* Text Content Container (Constrained so it remains readable) */}
              <div className="max-w-3xl">
                <p className="text-[13px] font-bold tracking-[0.25em] uppercase mb-4 text-[#C9A84C]">
                  Find your perfect
                </p>
                <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold leading-tight mb-4 text-[#2A2A2A]"
                    style={{ fontFamily: 'var(--font-serif)' }}>
                  Wedding Vendors
                </h1>
                <p className="text-[13px] font-bold tracking-[0.25em] uppercase mb-8 text-[#C9A84C]">
                  In Sri Lanka
                </p>
                <p className="text-gray-800 text-xl mb-12 max-w-2xl leading-relaxed">
                  Discover and connect with the best wedding professionals to make your dream day unforgettable.
                </p>
              </div>

              {/* Search Bar Container - Made much wider (max-w-5xl) */}
              <div className="w-full max-w-6xl bg-white/40 backdrop-blur-md rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.08)] p-3 mb-16 border border-white/60">
                <form onSubmit={handleSearch}
                      className="flex flex-col md:flex-row items-center gap-3 w-full">
                  
                  {/* Category Dropdown */}
                  <div className="flex-1 flex items-center w-full bg-white rounded-xl px-5 py-4 shadow-sm border border-white/80">
                    <CheckCircle2 className="w-5 h-5 text-[#C9A84C] mr-3" />
                    <select
                      value={searchCategory}
                      onChange={(e) => setSearchCategory(e.target.value)}
                      className="w-full bg-transparent text-gray-800 outline-none cursor-pointer text-base font-medium"
                    >
                      <option value="">All Categories</option>
                      {CATEGORIES.map((c) => (
                        <option key={c.name} value={c.name}>{c.name}</option>
                      ))}
                    </select>
                  </div>

                  {/* Text Search Input - Given flex-[2] to make it the longest input */}
                  <div className="flex-[2] flex items-center w-full bg-white rounded-xl px-5 py-4 shadow-sm border border-white/80">
                    <Search className="w-5 h-5 text-gray-400 mr-3" />
                    <input
                      type="text"
                      placeholder="Search by vendor name..."
                      className="w-full bg-transparent text-gray-800 outline-none text-base placeholder-gray-400"
                    />
                  </div>

                  {/* Location Dropdown */}
                  <div className="flex-1 flex items-center w-full bg-white rounded-xl px-5 py-4 shadow-sm border border-white/80">
                    <MapPin className="w-5 h-5 text-[#C9A84C] mr-3" />
                    <select
                      value={searchLocation}
                      onChange={(e) => setSearchLocation(e.target.value)}
                      className="w-full bg-transparent text-gray-800 outline-none cursor-pointer text-base font-medium"
                    >
                      {SRI_LANKA_LOCATIONS.map((l) => (
                        <option key={l} value={l}>{l}</option>
                      ))}
                    </select>
                  </div>

                  {/* Submit Button */}
                  <button type="submit" className="w-full md:w-auto md:px-12 bg-gradient-to-r from-[#C9A84C] to-[#B5953F] hover:from-[#B5953F] hover:to-[#A07B28] text-white py-4 rounded-xl font-bold transition-all text-base whitespace-nowrap shadow-md">
                    Search Vendors
                  </button>
                </form>
              </div>

              {/* Trust Badges - Stretched to match the search bar width (max-w-5xl) with larger gaps */}
              <div className="w-full max-w-7xl grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 py-8">
                {TRUST_BADGES.map((badge, idx) => (
                  <div key={idx} className="flex flex-col items-center sm:items-start text-center sm:text-left">
                    <badge.icon className="w-8 h-8 text-[#C9A84C] mb-3" strokeWidth={1.5} />
                    <h4 className="text-[#2A2A2A] text-base font-bold mb-1">{badge.title}</h4>
                    <p className="text-gray-700 text-sm">{badge.desc}</p>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ── BROWSE BY CATEGORY ── */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-gray-400 mb-3">Top Categories</p>
          <h2 className="text-3xl sm:text-4xl font-medium text-[#2A2A2A] mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
            Browse by Category
          </h2>
          <p className="text-gray-500 text-sm">Explore our handpicked categories of wedding professionals.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {CATEGORIES.map(({ name, icon: Icon, count }, idx) => (
            <button
              key={name}
              onClick={() => navigate(`/search?category=${encodeURIComponent(name)}`)}
              className="bg-white rounded-2xl p-6 text-center border border-gray-100 shadow-[0_2px_15px_rgb(0,0,0,0.03)] hover:shadow-[0_10px_40px_rgb(201,168,76,0.12)] hover:-translate-y-1 transition-all duration-300 group flex flex-col items-center justify-center"
            >
              {/* Elegant Circular Background for the Icon */}
              <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-gradient-to-br from-[#FFFDF9] to-[#F7EED8] flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-sm border border-[#F0E3C4]">
                <Icon className="w-7 h-7 text-[#B89030] stroke-[1.5]" />
              </div>
              <h3 className="font-semibold text-[#2A2A2A] mb-1.5 text-[15px]">{name}</h3>
              <p className="text-xs text-gray-400 font-medium">{count}</p>
            </button>
          ))}
        </div>
      </section>

      {/* ── FEATURED VENDORS ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center mb-16">
            <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-gray-400 mb-3">Featured Vendors</p>
            <h2 className="text-3xl sm:text-4xl font-medium text-[#2A2A2A] mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
              Featured Vendors
            </h2>
            <p className="text-gray-500 text-sm">Handpicked top-rated vendors for your special day.</p>
          </div>

          {featuredError && (
            <div className="bg-red-50 text-red-500 rounded-xl px-5 py-4 mb-8 text-center text-sm border border-red-100">
              {featuredError}
            </div>
          )}

          {loading ? (
            <div className="flex justify-center py-20">
              <LoadingSpinner message="Loading featured vendors..." />
            </div>
          ) : featuredVendors.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <Star className="w-12 h-12 mx-auto mb-4 opacity-20" />
              <p>No featured vendors yet. Check back soon!</p>
            </div>
          ) : (
            <div className="relative group">
              <div
                ref={carouselRef}
                className="flex gap-6 overflow-x-auto scroll-hide pb-8 pt-4 px-2"
                style={{ scrollSnapType: 'x mandatory' }}
              >
                {featuredVendors.map((vendor) => (
                  <div key={vendor._id} style={{ minWidth: '300px', scrollSnapAlign: 'start' }}>
                    <VendorCard vendor={vendor} />
                  </div>
                ))}
              </div>
              
              {/* Carousel Controls */}
              <button onClick={() => scrollCarousel(-1)}
                      className="absolute left-0 top-1/2 -translate-y-1/2 -ml-4 w-12 h-12 bg-white rounded-full shadow-[0_4px_20px_rgb(0,0,0,0.1)] flex items-center justify-center text-gray-600 hover:text-[#C9A84C] opacity-0 group-hover:opacity-100 transition-opacity hidden md:flex border border-gray-100 hover:border-[#C9A84C]">
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button onClick={() => scrollCarousel(1)}
                      className="absolute right-0 top-1/2 -translate-y-1/2 -mr-4 w-12 h-12 bg-white rounded-full shadow-[0_4px_20px_rgb(0,0,0,0.1)] flex items-center justify-center text-gray-600 hover:text-[#C9A84C] opacity-0 group-hover:opacity-100 transition-opacity hidden md:flex border border-gray-100 hover:border-[#C9A84C]">
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          )}

          <div className="text-center mt-12">
            <button onClick={() => navigate('/search')}
                    className="bg-white border border-[#C9A84C] text-[#C9A84C] hover:bg-[#FAF9F6] px-10 py-3 rounded-lg text-sm font-semibold transition-colors shadow-sm">
              View All Vendors
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;