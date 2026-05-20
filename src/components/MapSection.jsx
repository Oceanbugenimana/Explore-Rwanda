import { useState, useEffect, useRef } from 'react';
import L from 'leaflet';
import {
  FaMountain, FaTree, FaPaw, FaLandmark, FaWater,
  FaExternalLinkAlt, FaLayerGroup,
} from 'react-icons/fa';
import { useLang } from '../context/LanguageContext';

// Fix Leaflet default icon paths broken by bundlers
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl:       'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl:     'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const attractions = [
  {
    id: 1, name: 'Volcanoes National Park', icon: FaMountain,
    description: 'Home to endangered mountain gorillas in the Virunga Mountains.',
    coords: [-1.4833, 29.5167], color: '#00873E',
    image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=400&q=70',
    entry: '$1,500 gorilla permit',
  },
  {
    id: 2, name: 'Nyungwe Forest', icon: FaTree,
    description: "Africa's oldest rainforest with chimpanzees and a 70 m canopy walkway.",
    coords: [-2.4833, 29.0167], color: '#059669',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=400&q=70',
    entry: '$50–$100 activity fees',
  },
  {
    id: 3, name: 'Akagera National Park', icon: FaPaw,
    description: "Rwanda's only savannah park — Big Five, boat safaris, 500+ birds.",
    coords: [-1.9167, 30.7500], color: '#D97706',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=400&q=70',
    entry: '$40/day park fee',
  },
  {
    id: 4, name: 'Kigali City', icon: FaLandmark,
    description: "Africa's cleanest capital — Genocide Memorial, arts, markets, cuisine.",
    coords: [-1.9441, 30.0619], color: '#2563EB',
    image: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=400&q=70',
    entry: 'Free',
  },
  {
    id: 5, name: 'Lake Kivu', icon: FaWater,
    description: 'Great Lake on the DRC border — beaches, boat trips, kayaking.',
    coords: [-2.0000, 29.1167], color: '#0891B2',
    image: 'https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?auto=format&fit=crop&w=400&q=70',
    entry: 'Free',
  },
  {
    id: 6, name: 'Musanze Caves', icon: FaMountain,
    description: '2 km ancient lava tubes beneath Musanze town.',
    coords: [-1.4990, 29.6340], color: '#7C3AED',
    image: 'https://images.unsplash.com/photo-1520637836862-4d197d17c93a?auto=format&fit=crop&w=400&q=70',
    entry: '$10 guided tour',
  },
  {
    id: 7, name: 'Twin Lakes Ruhondo & Burera', icon: FaWater,
    description: 'Scenic crater lakes in the Virunga foothills — kayaking & cycling.',
    coords: [-1.4500, 29.7000], color: '#0E7490',
    image: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=400&q=70',
    entry: 'Free',
  },
  {
    id: 8, name: 'Gishwati-Mukura NP', icon: FaTree,
    description: "Rwanda's newest park — chimps, golden monkeys, 230+ birds.",
    coords: [-1.9000, 29.3500], color: '#065F46',
    image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=400&q=70',
    entry: '$50 activity fee',
  },
];

const tileLayers = [
  { id: 'streets',   label: 'Streets',   url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',                                                              attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' },
  { id: 'satellite', label: 'Satellite', url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',                    attribution: '© Esri' },
  { id: 'topo',      label: 'Terrain',   url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',                                                                 attribution: '© OpenTopoMap' },
];

// Pure Leaflet map — no react-leaflet, avoids StrictMode double-init
function LeafletMap({ active, tileLayer, onMarkerClick }) {
  const containerRef = useRef(null);
  const mapRef       = useRef(null);
  const markersRef   = useRef([]);
  const tileRef      = useRef(null);

  // Init map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [-1.9403, 29.8739],
      zoom: 8,
      scrollWheelZoom: false,
      zoomControl: true,
    });
    mapRef.current = map;

    // Initial tile layer
    tileRef.current = L.tileLayer(tileLayers[0].url, {
      attribution: tileLayers[0].attribution,
      maxZoom: 18,
    }).addTo(map);

    // Add markers
    attractions.forEach((attr) => {
      const icon = L.divIcon({
        className: '',
        html: `<div style="
          width:34px;height:34px;border-radius:50% 50% 50% 0;
          background:${attr.color};border:3px solid white;
          transform:rotate(-45deg);
          box-shadow:0 2px 8px rgba(0,0,0,0.35);
          cursor:pointer;
        "></div>`,
        iconSize: [34, 34],
        iconAnchor: [17, 34],
        popupAnchor: [0, -36],
      });

      const popup = L.popup({ maxWidth: 260, className: 'rw-popup' }).setContent(`
        <div style="font-family:'Poppins',sans-serif">
          <img src="${attr.image}" alt="${attr.name}"
            style="width:100%;height:110px;object-fit:cover;border-radius:8px;margin-bottom:8px" />
          <p style="font-weight:700;color:#111;font-size:13px;margin:0 0 4px">${attr.name}</p>
          <p style="color:#6b7280;font-size:11px;line-height:1.5;margin:0 0 8px">${attr.description}</p>
          <div style="display:flex;align-items:center;justify-content:space-between">
            <span style="font-size:11px;background:#e6f5ec;color:#00873E;font-weight:600;padding:2px 8px;border-radius:20px">${attr.entry}</span>
            <a href="https://www.google.com/maps/search/${encodeURIComponent(attr.name + ' Rwanda')}"
              target="_blank" rel="noopener noreferrer"
              style="font-size:11px;color:#00873E;font-weight:600;text-decoration:none">
              Google Maps ↗
            </a>
          </div>
        </div>
      `);

      const marker = L.marker(attr.coords, { icon })
        .addTo(map)
        .bindPopup(popup)
        .on('click', () => onMarkerClick(attr));

      markersRef.current.push({ id: attr.id, marker });
    });

    return () => {
      map.remove();
      mapRef.current = null;
      markersRef.current = [];
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Fly to active marker
  useEffect(() => {
    if (!mapRef.current || !active) return;
    mapRef.current.flyTo(active.coords, 10, { duration: 1.2 });
  }, [active]);

  // Swap tile layer
  useEffect(() => {
    if (!mapRef.current || !tileLayer) return;
    if (tileRef.current) {
      mapRef.current.removeLayer(tileRef.current);
    }
    tileRef.current = L.tileLayer(tileLayer.url, {
      attribution: tileLayer.attribution,
      maxZoom: 18,
    }).addTo(mapRef.current);
  }, [tileLayer]);

  return (
    <div ref={containerRef} style={{ height: '100%', width: '100%' }} />
  );
}

export default function MapSection() {
  const { t } = useLang();
  const [active, setActive]           = useState(attractions[0]);
  const [tileLayer, setTileLayer]     = useState(tileLayers[0]);
  const [showLayerMenu, setShowLayerMenu] = useState(false);

  return (
    <section id="map" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            {t.map.badge}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
            {t.map.title}
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">{t.map.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Map */}
          <div
            className="lg:col-span-2 relative rounded-2xl overflow-hidden shadow-xl border border-gray-200"
            style={{ height: 480 }}
          >
            <LeafletMap
              active={active}
              tileLayer={tileLayer}
              onMarkerClick={setActive}
            />

            {/* Layer switcher */}
            <div className="absolute top-3 right-3 z-[1000]">
              <button
                onClick={() => setShowLayerMenu((v) => !v)}
                className="w-9 h-9 bg-white rounded-lg shadow-md flex items-center justify-center text-gray-600 hover:text-primary transition-colors border border-gray-200"
                title="Change map style"
              >
                <FaLayerGroup size={14} />
              </button>
              {showLayerMenu && (
                <div className="absolute top-10 right-0 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden w-32">
                  {tileLayers.map((tl) => (
                    <button
                      key={tl.id}
                      onClick={() => { setTileLayer(tl); setShowLayerMenu(false); }}
                      className={`w-full text-left px-3 py-2 text-xs font-medium transition-colors ${
                        tileLayer.id === tl.id
                          ? 'bg-primary text-white'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {tl.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Rwanda label */}
            <div className="absolute bottom-3 left-3 z-[1000] bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1.5 text-xs font-semibold text-gray-700 shadow-sm border border-gray-200">
              🇷🇼 Rwanda
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-2">
            <h3 className="font-semibold text-gray-500 text-xs uppercase tracking-wider mb-3 px-1">
              {t.map.keyAttractions}
            </h3>
            {attractions.map((attr) => {
              const Icon = attr.icon;
              const isActive = active?.id === attr.id;
              return (
                <button
                  key={attr.id}
                  onClick={() => setActive(attr)}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all ${
                    isActive
                      ? 'bg-primary text-white shadow-md shadow-primary/30'
                      : 'bg-white text-gray-700 hover:bg-primary-light hover:text-primary shadow-sm border border-gray-100'
                  }`}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: isActive ? 'rgba(255,255,255,0.2)' : attr.color + '20' }}
                  >
                    <Icon style={{ color: isActive ? 'white' : attr.color }} size={14} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-medium text-xs leading-tight truncate">{attr.name}</div>
                    {isActive && (
                      <div className="text-xs text-white/75 mt-0.5 line-clamp-1">{attr.description}</div>
                    )}
                  </div>
                  {isActive && (
                    <div className="w-1.5 h-1.5 bg-secondary rounded-full flex-shrink-0 animate-pulse" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active detail card */}
        {active && (
          <div className="mt-6 bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
            <div className="flex flex-col sm:flex-row">
              <img
                src={active.image}
                alt={active.name}
                className="w-full sm:w-48 h-36 object-cover flex-shrink-0"
              />
              <div className="p-5 flex-1">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg">{active.name}</h4>
                    <p className="text-gray-500 text-sm mt-1 leading-relaxed">{active.description}</p>
                  </div>
                  <span className="bg-primary-light text-primary text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap flex-shrink-0">
                    {active.entry}
                  </span>
                </div>
                <a
                  href={`https://www.google.com/maps/search/${encodeURIComponent(active.name + ' Rwanda')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-3 text-sm text-primary font-semibold hover:underline"
                >
                  {t.map.openInMaps} <FaExternalLinkAlt size={11} />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .rw-popup .leaflet-popup-content-wrapper {
          border-radius: 12px;
          padding: 0;
          overflow: hidden;
          box-shadow: 0 8px 24px rgba(0,0,0,0.15);
        }
        .rw-popup .leaflet-popup-content { margin: 12px; }
        .rw-popup .leaflet-popup-tip-container { display: none; }
      `}</style>
    </section>
  );
}
