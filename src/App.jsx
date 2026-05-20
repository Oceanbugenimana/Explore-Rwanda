import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Destinations from './components/Destinations';
import MapSection from './components/MapSection';
import Accommodations from './components/Accommodations';
import ItineraryPlanner from './components/ItineraryPlanner';
import Reviews from './components/Reviews';
import Transportation from './components/Transportation';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import LanguageSelector from './components/LanguageSelector';
import { useAuth } from './hooks/useAuth';
import { useLang } from './context/LanguageContext';

export default function App() {
  const { user, logout } = useAuth();
  const { t } = useLang();
  const [authModal, setAuthModal] = useState(null); // null | 'login' | 'signup'
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    const el = document.getElementById('destinations');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAuthSuccess = () => {
    showToast(
      authModal === 'login'
        ? t.auth.welcomeMsg
        : t.auth.welcomeNewMsg
    );
  };

  const handleLogout = () => {
    logout();
    showToast(t.nav.signout + ' ✓', 'info');
  };

  return (
    <div className="min-h-screen bg-gray-50 font-poppins">
      <Navbar
        onAuthClick={(mode) => setAuthModal(mode)}
        user={user}
        onLogout={handleLogout}
      />

      <main>
        <Hero onSearch={handleSearch} />
        <Destinations searchQuery={searchQuery} />
        <MapSection />
        <Accommodations searchQuery={searchQuery} />
        <ItineraryPlanner />
        <Reviews user={user} onAuthRequired={() => setAuthModal('login')} />
        <Transportation />
      </main>

      <Footer />
      <LanguageSelector />

      {/* Auth Modal */}
      {authModal && (
        <AuthModal
          mode={authModal}
          onClose={() => setAuthModal(null)}
          onAuthSuccess={handleAuthSuccess}
        />
      )}

      {/* Toast notification */}
      {toast && (
        <div
          className={`fixed bottom-24 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl shadow-xl text-sm font-medium flex items-center gap-2 transition-all ${
            toast.type === 'info'
              ? 'bg-gray-800 text-white'
              : 'bg-green-600 text-white'
          }`}
          style={{ animation: 'toastIn 0.3s ease-out' }}
        >
          <span>{toast.type === 'info' ? 'ℹ️' : '✅'}</span>
          {toast.message}
        </div>
      )}

      <style>{`
        @keyframes toastIn {
          from { opacity: 0; transform: translateX(-50%) translateY(12px); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
      `}</style>
    </div>
  );
}
