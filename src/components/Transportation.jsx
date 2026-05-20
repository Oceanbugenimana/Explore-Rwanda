import { useState } from 'react';
import { FaTaxi, FaBus, FaCar, FaPlane, FaArrowRight, FaTimes } from 'react-icons/fa';
import { transportOptions } from '../data';
import { useLang } from '../context/LanguageContext';

const iconMap = { taxi: FaTaxi, bus: FaBus, car: FaCar, plane: FaPlane };

const tips = [
  { emoji: '🛂', titleKey: 'Visa on Arrival',      text: 'Citizens of most countries can get a visa on arrival at Kigali International Airport. East African Community members enter free.' },
  { emoji: '💉', titleKey: 'Health Requirements',  text: 'Yellow fever vaccination certificate required if arriving from endemic countries. Malaria prophylaxis recommended.' },
  { emoji: '💱', titleKey: 'Currency',              text: 'Rwandan Franc (RWF). USD widely accepted. ATMs available in Kigali and major towns. Credit cards accepted at hotels.' },
  { emoji: '📱', titleKey: 'Connectivity',          text: 'Excellent 4G LTE coverage nationwide. Local SIM cards (MTN or Airtel) available at the airport from ~$2.' },
];

export default function Transportation() {
  const { t } = useLang();
  const [selected, setSelected] = useState(null);

  return (
    <section id="transport" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">{t.transport.badge}</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">{t.transport.title}</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">{t.transport.subtitle}</p>
        </div>

        {/* Transport Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {transportOptions.map((opt) => {
            const Icon = iconMap[opt.icon];
            return (
              <div key={opt.id}
                className="group bg-gray-50 hover:bg-primary rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/20 cursor-pointer border border-gray-100 hover:border-primary"
                onClick={() => setSelected(opt)}>
                <div className="w-16 h-16 bg-primary-light group-hover:bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-colors">
                  <Icon className="text-primary group-hover:text-white text-2xl transition-colors" />
                </div>
                <h3 className="font-bold text-gray-900 group-hover:text-white mb-2 transition-colors">{opt.title}</h3>
                <p className="text-gray-500 group-hover:text-white/80 text-sm mb-4 transition-colors">{opt.description}</p>
                <span className="inline-flex items-center gap-1 text-primary group-hover:text-white text-sm font-semibold transition-colors">
                  {t.transport.learnMore} <FaArrowRight size={10} />
                </span>
              </div>
            );
          })}
        </div>

        {/* Travel Tips */}
        <div className="bg-gradient-to-br from-primary to-primary-dark rounded-2xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-2">{t.transport.travelTips}</h3>
          <p className="text-white/70 mb-8">{t.transport.tipsSubtitle}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {tips.map((tip) => (
              <div key={tip.titleKey} className="bg-white/10 backdrop-blur-sm rounded-xl p-5 hover:bg-white/20 transition-colors">
                <div className="text-3xl mb-3">{tip.emoji}</div>
                <h4 className="font-semibold mb-2">{tip.titleKey}</h4>
                <p className="text-white/70 text-sm leading-relaxed">{tip.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-8 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-primary-light rounded-2xl flex items-center justify-center">
                  {(() => { const Icon = iconMap[selected.icon]; return <Icon className="text-primary text-2xl" />; })()}
                </div>
                <h3 className="text-xl font-bold text-gray-900">{selected.title}</h3>
              </div>
              <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-gray-600 transition-colors">
                <FaTimes />
              </button>
            </div>
            <p className="text-gray-600 mb-4">{selected.description}</p>
            <div className="bg-primary-light rounded-xl p-4">
              <p className="text-primary text-sm font-medium">{selected.details}</p>
            </div>
            <button onClick={() => setSelected(null)}
              className="mt-6 w-full bg-primary hover:bg-primary-dark text-white py-3 rounded-xl font-semibold transition-colors">
              {t.transport.gotIt}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
