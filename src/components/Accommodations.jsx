import { useState } from 'react';
import { FaMapMarkerAlt, FaStar, FaStarHalfAlt, FaRegStar, FaHeart, FaRegHeart, FaTimes } from 'react-icons/fa';
import { accommodations } from '../data';
import { useLang } from '../context/LanguageContext';

const FILTERS = ['All', 'Hotels', 'Lodges', 'Guesthouses', 'Vacation Rentals'];

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1,2,3,4,5].map((s) => {
        if (rating >= s) return <FaStar key={s} className="text-secondary text-sm" />;
        if (rating >= s - 0.5) return <FaStarHalfAlt key={s} className="text-secondary text-sm" />;
        return <FaRegStar key={s} className="text-secondary text-sm" />;
      })}
      <span className="text-gray-500 text-xs ml-1">({rating})</span>
    </div>
  );
}

export default function Accommodations({ searchQuery }) {
  const { t } = useLang();
  const [activeFilter, setActiveFilter] = useState('All');
  const [wishlist, setWishlist] = useState([]);
  const [selected, setSelected] = useState(null);

  const filtered = accommodations.filter((a) => {
    const matchFilter = activeFilter === 'All' || a.type === activeFilter;
    const matchSearch = !searchQuery ||
      a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchFilter && matchSearch;
  });

  const toggleWishlist = (id, e) => {
    e.stopPropagation();
    setWishlist((prev) => prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]);
  };

  return (
    <section id="accommodations" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">{t.accommodations.badge}</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">{t.accommodations.title}</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">{t.accommodations.subtitle}</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {FILTERS.map((f) => (
            <button key={f} onClick={() => setActiveFilter(f)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                activeFilter === f
                  ? 'bg-primary text-white shadow-md shadow-primary/30'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-primary hover:text-primary'
              }`}>
              {t.accommodations.filters[f] || f}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <p className="text-lg">No accommodations found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((acc) => (
              <div key={acc.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
                onClick={() => setSelected(acc)}>
                <div className="relative h-48 overflow-hidden">
                  <img src={acc.image} alt={acc.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <button onClick={(e) => toggleWishlist(acc.id, e)}
                    className="absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center shadow-sm hover:scale-110 transition-transform"
                    aria-label="Wishlist">
                    {wishlist.includes(acc.id) ? <FaHeart className="text-red-500 text-sm" /> : <FaRegHeart className="text-gray-400 text-sm" />}
                  </button>
                  <span className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm text-primary text-xs font-semibold px-2 py-1 rounded-md">
                    {t.accommodations.filters[acc.type] || acc.type}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-gray-900 mb-1 group-hover:text-primary transition-colors line-clamp-1">{acc.name}</h3>
                  <div className="flex items-center gap-1 text-gray-400 text-xs mb-2">
                    <FaMapMarkerAlt className="text-primary" /><span>{acc.location}</span>
                  </div>
                  <StarRating rating={acc.rating} />
                  <div className="flex items-center justify-between mt-3">
                    <div>
                      <span className="text-xl font-bold text-gray-900">${acc.price}</span>
                      <span className="text-gray-400 text-xs">{t.accommodations.perNight}</span>
                    </div>
                    <button onClick={(e) => { e.stopPropagation(); setSelected(acc); }}
                      className="bg-primary hover:bg-primary-dark text-white text-xs px-3 py-1.5 rounded-lg font-medium transition-colors">
                      {t.accommodations.view}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-56">
              <img src={selected.image} alt={selected.name} className="w-full h-full object-cover" />
              <button onClick={() => setSelected(null)}
                className="absolute top-3 right-3 bg-white/90 rounded-full w-8 h-8 flex items-center justify-center text-gray-600 hover:text-red-500">
                <FaTimes size={14} />
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-xl font-bold text-gray-900">{selected.name}</h3>
                <span className="bg-primary-light text-primary text-xs font-semibold px-2 py-1 rounded-md">
                  {t.accommodations.filters[selected.type] || selected.type}
                </span>
              </div>
              <div className="flex items-center gap-1 text-gray-400 text-sm mb-3">
                <FaMapMarkerAlt className="text-primary" /><span>{selected.location}</span>
              </div>
              <StarRating rating={selected.rating} />
              <p className="text-gray-500 text-sm mt-1">{selected.reviews} reviews</p>
              <div className="mt-4">
                <h4 className="font-semibold text-gray-800 mb-2 text-sm">{t.accommodations.amenities}</h4>
                <div className="flex flex-wrap gap-2">
                  {selected.amenities.map((a) => (
                    <span key={a} className="bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full">{a}</span>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between mt-6">
                <div>
                  <span className="text-2xl font-bold text-gray-900">${selected.price}</span>
                  <span className="text-gray-400 text-sm">{t.accommodations.perNight}</span>
                </div>
                <button onClick={() => setSelected(null)}
                  className="bg-primary hover:bg-primary-dark text-white px-6 py-2.5 rounded-xl font-semibold transition-colors">
                  {t.accommodations.bookNow}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
