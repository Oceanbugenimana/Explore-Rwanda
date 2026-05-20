import { useState } from 'react';
import {
  FaArrowRight, FaMapMarkerAlt, FaClock, FaCalendarAlt,
  FaTimes, FaChevronLeft, FaChevronRight, FaMapPin,
} from 'react-icons/fa';
import { destinations } from '../data';
import { useLang } from '../context/LanguageContext';

const categories = ['All', 'wildlife', 'nature', 'culture', 'adventure', 'relaxation'];
const categoryEmoji = { wildlife:'🦍', nature:'🌿', culture:'🏛️', adventure:'🧗', relaxation:'🌊' };

function GalleryModal({ dest, onClose, t }) {
  const [activeImg, setActiveImg] = useState(0);
  const images = dest.gallery || [dest.image];
  const prev = () => setActiveImg((i) => (i - 1 + images.length) % images.length);
  const next = () => setActiveImg((i) => (i + 1) % images.length);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <div
        className="bg-white rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl"
        style={{ animation: 'modalIn 0.2s ease-out' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image */}
        <div className="relative h-72 sm:h-80 bg-gray-900 overflow-hidden">
          <img key={activeImg} src={images[activeImg]} alt={`${dest.name} ${activeImg + 1}`}
            className="w-full h-full object-cover" style={{ animation: 'fadeIn 0.3s ease-out' }} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          <button onClick={onClose}
            className="absolute top-3 right-3 w-9 h-9 bg-black/40 hover:bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center text-white">
            <FaTimes size={14} />
          </button>
          <span className="absolute top-3 left-3 bg-primary text-white text-xs font-semibold px-3 py-1 rounded-full capitalize flex items-center gap-1">
            {categoryEmoji[dest.category]} {dest.category}
          </span>
          {images.length > 1 && (
            <>
              <button onClick={(e) => { e.stopPropagation(); prev(); }}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-black/40 hover:bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center text-white">
                <FaChevronLeft size={12} />
              </button>
              <button onClick={(e) => { e.stopPropagation(); next(); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-black/40 hover:bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center text-white">
                <FaChevronRight size={12} />
              </button>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                {images.map((_, i) => (
                  <button key={i} onClick={(e) => { e.stopPropagation(); setActiveImg(i); }}
                    className={`rounded-full transition-all ${i === activeImg ? 'w-5 h-2 bg-white' : 'w-2 h-2 bg-white/50 hover:bg-white/80'}`} />
                ))}
              </div>
              <div className="absolute bottom-8 left-3 flex gap-2">
                {images.map((img, i) => (
                  <button key={i} onClick={(e) => { e.stopPropagation(); setActiveImg(i); }}
                    className={`w-12 h-9 rounded-lg overflow-hidden border-2 transition-all ${i === activeImg ? 'border-white scale-105' : 'border-transparent opacity-60 hover:opacity-90'}`}>
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-2xl font-bold text-gray-900 mb-1">{dest.name}</h3>
          {dest.location && (
            <div className="flex items-center gap-1.5 text-gray-400 text-xs mb-3">
              <FaMapPin className="text-primary" size={10} />
              <span>{dest.location}</span>
            </div>
          )}
          <p className="text-gray-600 text-sm leading-relaxed mb-5">{dest.description}</p>

          <div className="flex flex-wrap gap-4 mb-5 text-sm text-gray-500">
            {dest.bestTime && (
              <div className="flex items-center gap-1.5">
                <FaCalendarAlt className="text-primary" size={12} />
                <span>{t.destinations.bestTime}: <strong className="text-gray-700">{dest.bestTime}</strong></span>
              </div>
            )}
            {dest.duration && (
              <div className="flex items-center gap-1.5">
                <FaClock className="text-primary" size={12} />
                <span>{t.destinations.duration}: <strong className="text-gray-700">{dest.duration}</strong></span>
              </div>
            )}
            {dest.entry && (
              <div className="flex items-center gap-1.5">
                <span className="text-primary font-bold text-xs">$</span>
                <span><strong className="text-gray-700">{dest.entry}</strong></span>
              </div>
            )}
          </div>

          <div className="mb-5">
            <h4 className="font-semibold text-gray-800 mb-3 text-sm uppercase tracking-wide">
              {t.destinations.highlights}
            </h4>
            <div className="flex flex-wrap gap-2">
              {dest.highlights.map((h) => (
                <span key={h} className="bg-primary-light text-primary text-xs font-medium px-3 py-1.5 rounded-full flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full" />{h}
                </span>
              ))}
            </div>
          </div>

          <button onClick={onClose}
            className="w-full bg-primary hover:bg-primary-dark text-white py-3 rounded-xl font-semibold transition-colors shadow-md shadow-primary/20">
            {t.destinations.planVisit}
          </button>
        </div>
      </div>
      <style>{`
        @keyframes modalIn { from{opacity:0;transform:scale(.95) translateY(8px)} to{opacity:1;transform:scale(1) translateY(0)} }
        @keyframes fadeIn  { from{opacity:0} to{opacity:1} }
      `}</style>
    </div>
  );
}

export default function Destinations({ searchQuery }) {
  const { t } = useLang();
  const [activeCategory, setActiveCategory] = useState('All');
  const [selected, setSelected] = useState(null);
  const [imgErrors, setImgErrors] = useState({});

  const filtered = destinations.filter((d) => {
    const matchCat = activeCategory === 'All' || d.category === activeCategory;
    const matchSearch = !searchQuery ||
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <section id="destinations" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">{t.destinations.badge}</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">{t.destinations.title}</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">{t.destinations.subtitle}</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium capitalize transition-all ${
                activeCategory === cat
                  ? 'bg-primary text-white shadow-md shadow-primary/30'
                  : 'bg-gray-100 text-gray-600 hover:bg-primary-light hover:text-primary'
              }`}>
              {cat !== 'All' && categoryEmoji[cat] + ' '}
              {t.destinations.categories[cat] || cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <FaMapMarkerAlt className="mx-auto text-4xl mb-4 opacity-30" />
            <p className="text-lg">{t.destinations.noResults} "{searchQuery}"</p>
            <button onClick={() => setActiveCategory('All')}
              className="mt-4 text-primary text-sm font-medium hover:underline">
              {t.destinations.clearFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((dest) => (
              <div key={dest.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer border border-gray-100"
                onClick={() => setSelected(dest)}>
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-gray-100">
                  {imgErrors[dest.id] ? (
                    <div className="w-full h-full flex flex-col items-center justify-center text-gray-300">
                      <FaMapMarkerAlt size={32} /><span className="text-xs mt-2">{dest.name}</span>
                    </div>
                  ) : (
                    <img src={dest.image} alt={dest.name}
                      onError={() => setImgErrors((p) => ({ ...p, [dest.id]: true }))}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-primary text-xs font-semibold px-2 py-1 rounded-full capitalize">
                    {categoryEmoji[dest.category]} {t.destinations.categories[dest.category] || dest.category}
                  </span>
                  {dest.gallery && dest.gallery.length > 1 && (
                    <span className="absolute bottom-8 right-3 bg-black/50 text-white text-xs px-2 py-1 rounded-lg backdrop-blur-sm">
                      📷 {dest.gallery.length}
                    </span>
                  )}
                  {dest.duration && (
                    <span className="absolute bottom-3 left-3 bg-black/50 text-white text-xs px-2 py-1 rounded-lg backdrop-blur-sm flex items-center gap-1">
                      <FaClock size={9} /> {dest.duration}
                    </span>
                  )}
                  {/* Destination name overlay */}
                  <div className="absolute bottom-3 left-0 right-0 px-3">
                    <h3 className="text-white font-bold text-sm leading-tight drop-shadow-lg line-clamp-1">
                      {dest.name}
                    </h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <p className="text-gray-500 text-xs mb-3 line-clamp-2 leading-relaxed">{dest.description}</p>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {dest.highlights.slice(0, 2).map((h) => (
                      <span key={h} className="bg-primary-light text-primary text-xs px-2 py-0.5 rounded-md font-medium">{h}</span>
                    ))}
                    {dest.highlights.length > 2 && (
                      <span className="bg-gray-100 text-gray-500 text-xs px-2 py-0.5 rounded-md">+{dest.highlights.length - 2}</span>
                    )}
                  </div>
                  <button className="flex items-center gap-1.5 text-primary font-semibold text-xs group-hover:gap-2.5 transition-all">
                    {t.destinations.explore} <FaArrowRight size={10} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selected && <GalleryModal dest={selected} onClose={() => setSelected(null)} t={t} />}
    </section>
  );
}
