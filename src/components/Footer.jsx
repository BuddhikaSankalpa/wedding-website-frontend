import { Link } from 'react-router-dom';
import { Heart, Camera, Share2, Mail } from 'lucide-react';

const Footer = () => {
  const categories = ['Jewelry', 'Hotels', 'Photographers', 'Bride Dressing', 'Poruwa', 'Invitations', 'Cakes'];

  return (
    <footer style={{ background: '#1A1410', color: 'var(--color-cream)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Heart className="w-5 h-5 fill-current" style={{ color: 'var(--color-gold)' }} />
              <span className="text-2xl font-bold" style={{ fontFamily: 'var(--font-serif)', color: '#fff' }}>
                Ceylon<span style={{ color: 'var(--color-gold)' }}>Weddings</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
              Sri Lanka's premier wedding vendor directory. Connecting couples with the finest wedding professionals in the island.
            </p>
            <div className="flex gap-3 mt-5">
              {[Camera, Share2, Mail].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-200"
                   style={{ background: 'rgba(255,255,255,0.08)', color: 'var(--color-gold-light)' }}
                   onMouseEnter={e => e.currentTarget.style.background = 'var(--color-gold)'}
                   onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}>
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-sm font-semibold mb-4 uppercase tracking-widest" style={{ color: 'var(--color-gold)' }}>Categories</h4>
            <ul className="space-y-2">
              {categories.map((cat) => (
                <li key={cat}>
                  <Link to={`/category/${encodeURIComponent(cat)}`}
                        className="text-sm transition-colors duration-200 hover:text-yellow-400"
                        style={{ color: 'var(--color-text-muted)' }}>
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold mb-4 uppercase tracking-widest" style={{ color: 'var(--color-gold)' }}>Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: 'Browse All Vendors', path: '/search' },
                { label: 'Featured Vendors', path: '/search?featured=true' },
                { label: 'Admin Dashboard', path: '/admin' },
              ].map((link) => (
                <li key={link.label}>
                  <Link to={link.path}
                        className="text-sm transition-colors duration-200 hover:text-yellow-400"
                        style={{ color: 'var(--color-text-muted)' }}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold mb-4 uppercase tracking-widest" style={{ color: 'var(--color-gold)' }}>For Vendors</h4>
            <p className="text-sm mb-4" style={{ color: 'var(--color-text-muted)' }}>
              Want to list your business on Ceylon Weddings? Get in touch with us.
            </p>
            <a href="mailto:info@ceylonweddings.lk"
               className="inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg transition-all duration-200"
               style={{ background: 'var(--color-gold)', color: '#fff' }}
               onMouseEnter={e => e.currentTarget.style.background = 'var(--color-gold-dark)'}
               onMouseLeave={e => e.currentTarget.style.background = 'var(--color-gold)'}>
              <Mail className="w-4 h-4" />
              Contact Us
            </a>
          </div>
        </div>

        <div className="gold-divider mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
            © {new Date().getFullYear()} CeylonWeddings. All rights reserved.
          </p>
          <p className="text-xs flex items-center gap-1" style={{ color: 'var(--color-text-muted)' }}>
            Made with <Heart className="w-3 h-3 fill-current" style={{ color: 'var(--color-gold)' }} /> in Sri Lanka
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
