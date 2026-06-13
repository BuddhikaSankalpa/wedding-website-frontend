import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Heart, Search } from 'lucide-react';

const CATEGORIES = ['Jewelry', 'Hotels', 'Photographers', 'Bride Dressing', 'Poruwa', 'Invitations', 'Cakes', 'Other'];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQ, setSearchQ] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQ.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQ.trim())}`);
      setSearchQ('');
      setIsOpen(false);
    }
  };

  return (
    // CRITICAL FIX: Removed any background from the header wrapper. 
    // It is now completely transparent (bg-transparent).
    <header className="fixed top-4 left-0 right-0 z-50 w-full px-4 sm:px-6 lg:px-8 transition-all bg-transparent pointer-events-none">
      
      {/* The Floating Pill Container: Added pointer-events-auto so we can click inside it */}
      <div className="max-w-[1600px] mx-auto bg-white/95 backdrop-blur-md shadow-[0_4px_20px_rgb(0,0,0,0.06)] border border-white/60 rounded-full px-6 sm:px-8 pointer-events-auto">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <Heart className="w-5 h-5 fill-current text-[#C9A84C]" />
            <span className="text-2xl font-bold tracking-wide text-[#2A2A2A]"
                  style={{ fontFamily: 'var(--font-serif)' }}>
              Ceylon<span className="text-[#C9A84C]">Weddings</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {CATEGORIES.slice(0, 5).map((cat) => (
              <Link
                key={cat}
                to={`/category/${encodeURIComponent(cat)}`}
                className="text-sm font-medium text-gray-600 transition-colors duration-200 hover:text-[#C9A84C]"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                {cat}
              </Link>
            ))}
          </nav>

          {/* Search + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <form onSubmit={handleSearch} className="hidden md:flex items-center relative">
              <input
                type="text"
                placeholder="Search vendors..."
                value={searchQ}
                onChange={(e) => setSearchQ(e.target.value)}
                className="w-[220px] bg-white border border-gray-200 text-gray-700 text-sm rounded-full py-2.5 pl-5 pr-10 outline-none focus:border-[#C9A84C] transition-colors shadow-sm"
              />
              <button type="submit" className="absolute right-4 top-1/2 -translate-y-1/2 text-[#C9A84C]">
                <Search className="w-4 h-4" />
              </button>
            </form>
            
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-full text-gray-600 hover:bg-gray-100 transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden max-w-7xl mx-auto mt-2 bg-white/95 backdrop-blur-md shadow-lg rounded-2xl border border-gray-100 px-6 py-5 pointer-events-auto">
          <form onSubmit={handleSearch} className="flex items-center relative mb-5">
            <input
              type="text"
              placeholder="Search vendors..."
              value={searchQ}
              onChange={(e) => setSearchQ(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 text-gray-700 text-sm rounded-full py-3 pl-5 pr-10 outline-none focus:border-[#C9A84C]"
            />
            <button type="submit" className="absolute right-4 top-1/2 -translate-y-1/2 text-[#C9A84C]">
              <Search className="w-4 h-4" />
            </button>
          </form>
          
          <div className="grid grid-cols-2 gap-y-4 gap-x-2">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat}
                to={`/category/${encodeURIComponent(cat)}`}
                onClick={() => setIsOpen(false)}
                className="block text-sm font-medium text-gray-600 hover:text-[#C9A84C]"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;