import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MessageCircle, Phone, Mail, Globe, MapPin, Tag,
  X, ChevronLeft, ChevronRight, Eye, Star, ArrowLeft
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../lib/axios';

const PLACEHOLDER = 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&q=80';

const VendorProfile = () => {
  const { id } = useParams();
  const [vendor, setVendor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    fetchVendor();
  }, [id]);

  const fetchVendor = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/vendors/${id}`);
      setVendor(res.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Vendor not found.');
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsApp = async () => {
    try {
      // Fire analytics silently in background
      api.post(`/vendors/${id}/track-click`, { type: 'whatsapp' }).catch(() => {});
    } finally {
      const number = vendor.whatsappNumber.replace(/\D/g, '');
      window.open(`https://wa.me/${number}`, '_blank');
    }
  };

  const handleCall = async () => {
    try {
      api.post(`/vendors/${id}/track-click`, { type: 'call' }).catch(() => {});
    } finally {
      window.location.href = `tel:${vendor.phoneNumber}`;
    }
  };

  const allImages = vendor ? [
    vendor.coverImage || PLACEHOLDER,
    ...(vendor.gallery || [])
  ].filter(Boolean) : [];

  const nextImage = () => setLightboxIndex((i) => (i + 1) % allImages.length);
  const prevImage = () => setLightboxIndex((i) => (i - 1 + allImages.length) % allImages.length);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col" style={{ background: 'var(--color-cream)' }}>
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <LoadingSpinner size="lg" message="Loading vendor profile..." />
        </div>
      </div>
    );
  }

  if (error || !vendor) {
    return (
      <div className="min-h-screen flex flex-col" style={{ background: 'var(--color-cream)' }}>
        <Navbar />
        <div className="flex-1 flex items-center justify-center flex-col gap-4">
          <p className="text-xl" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-text-primary)' }}>{error || 'Vendor not found.'}</p>
          <Link to="/" className="btn-gold px-6 py-3 rounded-xl text-sm">Go Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: 'var(--color-cream)' }}>
      <Navbar />

      {/* Hero Cover */}
      <div className="relative overflow-hidden" style={{ height: '480px' }}>
        <img
          src={vendor.coverImage || PLACEHOLDER}
          alt={vendor.businessName}
          className="w-full h-full object-cover"
          onError={(e) => { e.target.src = PLACEHOLDER; }}
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(26,20,16,0.8) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)' }} />

        {/* Back button */}
        <button
          onClick={() => window.history.back()}
          className="absolute top-6 left-6 glass flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white transition-all duration-200 hover:bg-white/30"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        {/* Bottom overlay info */}
        <div className="absolute bottom-0 left-0 right-0 px-6 pb-8">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs px-3 py-1 rounded-full glass font-medium" style={{ color: '#fff', fontFamily: 'var(--font-sans)' }}>
                    {vendor.category}
                  </span>
                  {vendor.isFeatured && (
                    <span className="badge-featured flex items-center gap-1">
                      <Star className="w-3 h-3 fill-current" /> Featured
                    </span>
                  )}
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-serif)' }}>
                  {vendor.businessName}
                </h1>
                <div className="flex items-center gap-2 text-white/80 text-sm">
                  <MapPin className="w-4 h-4" />
                  <span>{vendor.location}</span>
                </div>
              </div>
              <div className="hidden sm:block">
                <div className="price-badge text-base px-5 py-2">
                  From LKR {vendor.startingPrice?.toLocaleString()}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="lg:grid lg:grid-cols-3 lg:gap-10">

          {/* ── MAIN CONTENT ── */}
          <div className="lg:col-span-2 space-y-8">

            {/* Description */}
            {vendor.description && (
              <div className="bg-white rounded-2xl p-8 shadow-sm">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-text-primary)' }}>
                  About {vendor.businessName}
                </h2>
                <div className="gold-divider mb-5" />
                <p className="leading-relaxed text-base" style={{ color: 'var(--color-text-secondary)', fontFamily: 'var(--font-sans)' }}>
                  {vendor.description}
                </p>
              </div>
            )}

            {/* Pricing */}
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-text-primary)' }}>
                Pricing
              </h2>
              <div className="gold-divider mb-5" />
              <div className="flex items-center gap-3">
                <Tag className="w-5 h-5" style={{ color: 'var(--color-gold)' }} />
                <div>
                  <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>Starting Price</p>
                  <p className="text-2xl font-bold" style={{ color: 'var(--color-gold-dark)', fontFamily: 'var(--font-serif)' }}>
                    LKR {vendor.startingPrice?.toLocaleString()}
                  </p>
                </div>
              </div>
              <p className="text-xs mt-3" style={{ color: 'var(--color-text-muted)' }}>
                * Contact the vendor directly for a detailed quote based on your requirements.
              </p>
            </div>

            {/* Gallery */}
            {allImages.length > 1 && (
              <div className="bg-white rounded-2xl p-8 shadow-sm">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-text-primary)' }}>
                  Gallery
                </h2>
                <div className="gold-divider mb-5" />
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {allImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setLightboxIndex(idx)}
                      className="relative overflow-hidden rounded-xl group cursor-zoom-in"
                      style={{ paddingTop: '75%' }}
                    >
                      <img
                        src={img}
                        alt={`Gallery ${idx + 1}`}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        onError={(e) => { e.target.src = PLACEHOLDER; }}
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 rounded-xl" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ── SIDEBAR: ACTION BAR ── */}
          <div className="lg:col-span-1 mt-8 lg:mt-0">
            <div className="sticky top-24 space-y-4">

              {/* Contact Card */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border" style={{ borderColor: 'var(--color-parchment)' }}>
                <h3 className="text-xl font-bold mb-1" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-text-primary)' }}>
                  Contact Vendor
                </h3>
                <p className="text-xs mb-5" style={{ color: 'var(--color-text-muted)' }}>Reach out directly to discuss your requirements</p>

                <div className="space-y-3">
                  {/* WhatsApp */}
                  {vendor.whatsappNumber && (
                    <button
                      onClick={handleWhatsApp}
                      className="w-full flex items-center gap-3 px-5 py-3.5 rounded-xl text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                      style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)', boxShadow: '0 4px 15px rgba(37,211,102,0.3)' }}
                    >
                      <MessageCircle className="w-5 h-5" />
                      WhatsApp Now
                    </button>
                  )}

                  {/* Call */}
                  {vendor.phoneNumber && (
                    <button
                      onClick={handleCall}
                      className="w-full flex items-center gap-3 px-5 py-3.5 rounded-xl text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                      style={{ background: 'linear-gradient(135deg, var(--color-gold-light), var(--color-gold-dark))', boxShadow: '0 4px 15px rgba(201,168,76,0.35)' }}
                    >
                      <Phone className="w-5 h-5" />
                      {vendor.phoneNumber}
                    </button>
                  )}

                  {/* Email */}
                  {vendor.email && (
                    <a
                      href={`mailto:${vendor.email}`}
                      className="w-full flex items-center gap-3 px-5 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 hover:scale-[1.02] border-2"
                      style={{ borderColor: 'var(--color-gold)', color: 'var(--color-gold-dark)' }}
                    >
                      <Mail className="w-5 h-5" />
                      Send Email
                    </a>
                  )}

                  {/* Website */}
                  {vendor.websiteLink && (
                    <a
                      href={vendor.websiteLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center gap-3 px-5 py-3.5 rounded-xl text-sm font-medium transition-all duration-300 hover:bg-gray-50"
                      style={{ background: 'var(--color-cream-dark)', color: 'var(--color-text-secondary)' }}
                    >
                      <Globe className="w-5 h-5" />
                      Visit Website
                    </a>
                  )}
                </div>
              </div>

              {/* Info summary */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border" style={{ borderColor: 'var(--color-parchment)' }}>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm" style={{ color: 'var(--color-text-muted)' }}>Category</span>
                    <span className="text-sm font-medium" style={{ color: 'var(--color-text-primary)' }}>{vendor.category}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm" style={{ color: 'var(--color-text-muted)' }}>Location</span>
                    <span className="text-sm font-medium" style={{ color: 'var(--color-text-primary)' }}>{vendor.location}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm" style={{ color: 'var(--color-text-muted)' }}>Starting Price</span>
                    <span className="text-sm font-semibold" style={{ color: 'var(--color-gold-dark)' }}>
                      LKR {vendor.startingPrice?.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm flex items-center gap-1" style={{ color: 'var(--color-text-muted)' }}>
                      <Eye className="w-3.5 h-3.5" /> Profile Views
                    </span>
                    <span className="text-sm font-medium" style={{ color: 'var(--color-text-primary)' }}>
                      {vendor.profileViews?.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── LIGHTBOX ── */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.95)' }}
          onClick={() => setLightboxIndex(null)}
        >
          <button
            onClick={(e) => { e.stopPropagation(); setLightboxIndex(null); }}
            className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors"
          >
            <X className="w-8 h-8" />
          </button>

          {allImages.length > 1 && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); prevImage(); }}
                className="absolute left-4 text-white/70 hover:text-white transition-colors p-2 rounded-full hover:bg-white/10"
              >
                <ChevronLeft className="w-8 h-8" />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); nextImage(); }}
                className="absolute right-4 text-white/70 hover:text-white transition-colors p-2 rounded-full hover:bg-white/10"
              >
                <ChevronRight className="w-8 h-8" />
              </button>
            </>
          )}

          <img
            src={allImages[lightboxIndex]}
            alt="Gallery"
            className="max-w-full object-contain rounded-xl"
            style={{ maxHeight: '90vh' }}
            onClick={(e) => e.stopPropagation()}
          />

          <div className="absolute bottom-4 text-white/60 text-sm">
            {lightboxIndex + 1} / {allImages.length}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default VendorProfile;
