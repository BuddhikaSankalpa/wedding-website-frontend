import { Link } from 'react-router-dom';
import { MapPin, Star } from 'lucide-react';

const PLACEHOLDER = 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&q=80';

const VendorCard = ({ vendor }) => {
  const {
    _id,
    businessName,
    category,
    location,
    startingPrice,
    coverImage,
    isFeatured,
  } = vendor;

  return (
    <Link to={`/vendor/${_id}`} className="vendor-card block group">
      {/* Cover Image */}
      <div className="relative overflow-hidden" style={{ paddingTop: '66%' }}>
        <img
          src={coverImage || PLACEHOLDER}
          alt={businessName}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => { e.target.src = PLACEHOLDER; }}
        />
        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span className="text-xs font-semibold px-3 py-1 rounded-full glass"
                style={{ color: 'var(--color-text-primary)', fontFamily: 'var(--font-sans)' }}>
            {category}
          </span>
        </div>
        {/* Featured badge */}
        {isFeatured && (
          <div className="absolute top-3 right-3">
            <span className="badge-featured flex items-center gap-1">
              <Star className="w-3 h-3 fill-current" /> Featured
            </span>
          </div>
        )}
        {/* Gradient overlay */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-1 truncate group-hover:text-yellow-700 transition-colors duration-200"
            style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-text-primary)' }}>
          {businessName}
        </h3>
        <div className="flex items-center gap-1 mb-3 text-sm" style={{ color: 'var(--color-text-muted)' }}>
          <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
          <span className="truncate">{location}</span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Starting from</span>
            <p className="font-semibold text-sm" style={{ color: 'var(--color-gold-dark)', fontFamily: 'var(--font-sans)' }}>
              LKR {startingPrice?.toLocaleString()}
            </p>
          </div>
          <span className="text-xs font-medium px-3 py-1.5 rounded-full transition-colors duration-200 group-hover:bg-yellow-50"
                style={{ background: 'var(--color-gold-pale)', color: 'var(--color-gold-dark)' }}>
            View Profile →
          </span>
        </div>
      </div>
    </Link>
  );
};

export default VendorCard;
