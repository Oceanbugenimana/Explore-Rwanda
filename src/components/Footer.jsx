import { useState } from 'react';
import {
  FaMountain, FaFacebookF, FaTwitter, FaInstagram, FaYoutube,
  FaMapMarkerAlt, FaPhone, FaEnvelope, FaArrowRight,
} from 'react-icons/fa';
import { useLang } from '../context/LanguageContext';

const navSections = [
  { labelKey: 'home',           href: '#home' },
  { labelKey: 'destinations',   href: '#destinations' },
  { labelKey: 'accommodations', href: '#accommodations' },
  { labelKey: 'itinerary',      href: '#itinerary' },
  { labelKey: 'transport',      href: '#transport' },
  { labelKey: 'reviews',        href: '#reviews' },
];

export default function Footer() {
  const { t } = useLang();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim() && email.includes('@')) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <FaMountain className="text-primary text-2xl" />
              <span className="text-xl font-bold">Explore Rwanda</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">{t.footer.tagline}</p>
            <div className="flex gap-3">
              {[
                { icon: FaFacebookF, label: 'Facebook', href: 'https://facebook.com' },
                { icon: FaTwitter,   label: 'Twitter',  href: 'https://twitter.com' },
                { icon: FaInstagram, label: 'Instagram',href: 'https://instagram.com' },
                { icon: FaYoutube,   label: 'YouTube',  href: 'https://youtube.com' },
              ].map(({ icon: Icon, label, href }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="w-9 h-9 bg-white/10 hover:bg-primary rounded-full flex items-center justify-center transition-colors">
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-secondary font-semibold mb-5">{t.footer.quickLinks}</h3>
            <ul className="space-y-3">
              {navSections.map(({ labelKey, href }) => (
                <li key={href}>
                  <button onClick={() => scrollTo(href)}
                    className="text-gray-400 hover:text-white text-sm flex items-center gap-2 group transition-colors">
                    <FaArrowRight size={10} className="text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    {t.nav[labelKey]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-secondary font-semibold mb-5">{t.footer.contact}</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <FaMapMarkerAlt className="text-primary mt-0.5 flex-shrink-0" />
                <span>KG 7 Ave, Kigali, Rwanda</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <FaPhone className="text-primary flex-shrink-0" />
                <a href="tel:+250788123456" className="hover:text-white transition-colors">+250 788 123 456</a>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <FaEnvelope className="text-primary flex-shrink-0" />
                <a href="mailto:info@explorerwanda.com" className="hover:text-white transition-colors">info@explorerwanda.com</a>
              </li>
            </ul>
            {/* Rwanda flag stripe */}
            <div className="flex mt-6 rounded-full overflow-hidden h-1.5">
              <div className="flex-1 bg-[#20603D]" />
              <div className="flex-1 bg-[#FAD201]" />
              <div className="flex-1 bg-[#E5BE01]" />
              <div className="flex-1 bg-[#1F75FE]" />
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-secondary font-semibold mb-5">{t.footer.newsletter}</h3>
            <p className="text-gray-400 text-sm mb-4 leading-relaxed">{t.footer.newsletterDesc}</p>
            {subscribed ? (
              <div className="bg-primary/20 border border-primary/30 rounded-xl p-4 text-primary text-sm font-medium">
                ✓ {t.footer.subscribed}
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.footer.emailPlaceholder}
                  className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 outline-none focus:border-primary transition-colors" />
                <button type="submit"
                  className="w-full bg-primary hover:bg-primary-dark text-white py-3 rounded-xl text-sm font-semibold transition-colors">
                  {t.footer.subscribe}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Explore Rwanda. {t.footer.rights}</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">{t.footer.privacy}</a>
            <a href="#" className="hover:text-white transition-colors">{t.footer.terms}</a>
            <a href="#" className="hover:text-white transition-colors">{t.footer.cookies}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
