import { useState } from 'react';
import { FaCalendarAlt, FaCheckCircle, FaDownload, FaPrint } from 'react-icons/fa';
import { itineraryTemplates } from '../data';
import { useLang } from '../context/LanguageContext';

const durations = ['3', '5', '7', '10'];
const interests = ['wildlife', 'culture', 'adventure', 'relaxation', 'mixed'];
const budgets = ['budget', 'midrange', 'luxury'];

const interestEmoji = { wildlife:'🦍', culture:'🏛️', adventure:'🧗', relaxation:'🌊', mixed:'✨' };
const budgetEmoji   = { budget:'💰', midrange:'💳', luxury:'💎' };

function getItinerary(duration, interest, budget) {
  const key = `${duration}-${interest}-${budget}`;
  if (itineraryTemplates[key]) return itineraryTemplates[key];
  const fallback = Object.keys(itineraryTemplates).find(
    (k) => k.startsWith(duration) || k.includes(interest)
  );
  return itineraryTemplates[fallback] || itineraryTemplates['5-wildlife-midrange'];
}

export default function ItineraryPlanner() {
  const { t } = useLang();
  const [form, setForm] = useState({ duration: '5', interest: 'wildlife', budget: 'midrange', travelers: 2 });
  const [itinerary, setItinerary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [expandedDay, setExpandedDay] = useState(null);

  const handleGenerate = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setItinerary(getItinerary(form.duration, form.interest, form.budget));
      setExpandedDay(0);
      setLoading(false);
    }, 800);
  };

  const DayList = ({ days }) => (
    <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1 scrollbar-hide">
      {days.map((day, idx) => (
        <div key={idx} className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm">
          <button onClick={() => setExpandedDay(expandedDay === idx ? null : idx)}
            className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                {day.day}
              </span>
              <span className="font-semibold text-gray-800 text-sm">{day.title}</span>
            </div>
            <span className="text-gray-400 text-lg">{expandedDay === idx ? '−' : '+'}</span>
          </button>
          {expandedDay === idx && (
            <div className="px-4 pb-4 border-t border-gray-50">
              <ul className="space-y-2 mt-3">
                {day.activities.map((act, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                    <FaCheckCircle className="text-primary mt-0.5 flex-shrink-0" size={12} />{act}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ))}
    </div>
  );

  const sampleDays = [
    { day:1, title:'Arrival in Kigali', activities:['Arrive at Kigali International Airport','Check into your hotel','Visit the Kigali Genocide Memorial','Explore Kimironko Market','Dinner at a local restaurant'] },
    { day:2, title:'Travel to Volcanoes National Park', activities:['Morning drive to Musanze','Check into lodge near the park','Cultural village visit','Briefing for gorilla trekking'] },
    { day:3, title:'Gorilla Trekking Experience', activities:['Early morning gorilla trekking','Spend an hour with mountain gorillas','Return to lodge for relaxation','Optional golden monkey trekking'] },
  ];

  return (
    <section id="itinerary" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">{t.itinerary.badge}</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">{t.itinerary.title}</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">{t.itinerary.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Form */}
          <div className="bg-gray-50 rounded-2xl p-8 shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <FaCalendarAlt className="text-primary" />{t.itinerary.build}
            </h3>
            <form onSubmit={handleGenerate} className="space-y-5">
              {/* Duration */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">{t.itinerary.duration}</label>
                <div className="grid grid-cols-4 gap-2">
                  {durations.map((d) => (
                    <button key={d} type="button" onClick={() => setForm({ ...form, duration: d })}
                      className={`py-2 rounded-lg text-sm font-medium transition-all ${
                        form.duration === d ? 'bg-primary text-white shadow-md'
                          : 'bg-white border border-gray-200 text-gray-600 hover:border-primary hover:text-primary'
                      }`}>
                      {d === '10' ? '10+' : d} Days
                    </button>
                  ))}
                </div>
              </div>

              {/* Interests */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">{t.itinerary.interests}</label>
                <div className="flex flex-wrap gap-2">
                  {interests.map((i) => (
                    <button key={i} type="button" onClick={() => setForm({ ...form, interest: i })}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        form.interest === i ? 'bg-primary text-white shadow-md'
                          : 'bg-white border border-gray-200 text-gray-600 hover:border-primary hover:text-primary'
                      }`}>
                      {interestEmoji[i]} {i.charAt(0).toUpperCase() + i.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Budget */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">{t.itinerary.budget}</label>
                <div className="grid grid-cols-3 gap-2">
                  {budgets.map((b) => (
                    <button key={b} type="button" onClick={() => setForm({ ...form, budget: b })}
                      className={`py-2 rounded-lg text-sm font-medium capitalize transition-all ${
                        form.budget === b ? 'bg-primary text-white shadow-md'
                          : 'bg-white border border-gray-200 text-gray-600 hover:border-primary hover:text-primary'
                      }`}>
                      {budgetEmoji[b]} {b.charAt(0).toUpperCase() + b.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Travelers */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">{t.itinerary.travelers}</label>
                <div className="flex items-center gap-3">
                  <button type="button" onClick={() => setForm({ ...form, travelers: Math.max(1, form.travelers - 1) })}
                    className="w-10 h-10 rounded-full bg-white border border-gray-200 text-gray-600 hover:border-primary hover:text-primary font-bold text-lg transition-colors">−</button>
                  <span className="text-2xl font-bold text-gray-900 w-8 text-center">{form.travelers}</span>
                  <button type="button" onClick={() => setForm({ ...form, travelers: Math.min(20, form.travelers + 1) })}
                    className="w-10 h-10 rounded-full bg-white border border-gray-200 text-gray-600 hover:border-primary hover:text-primary font-bold text-lg transition-colors">+</button>
                  <span className="text-gray-500 text-sm">
                    {form.travelers === 1 ? t.itinerary.traveler : t.itinerary.travelersPlural}
                  </span>
                </div>
              </div>

              <button type="submit" disabled={loading}
                className="w-full bg-primary hover:bg-primary-dark text-white py-3.5 rounded-xl font-semibold transition-all shadow-md shadow-primary/30 disabled:opacity-70 flex items-center justify-center gap-2">
                {loading ? (
                  <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />{t.itinerary.generating}</>
                ) : t.itinerary.generate}
              </button>
            </form>
          </div>

          {/* Preview */}
          <div className="bg-gray-50 rounded-2xl p-8 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">
                {itinerary ? t.itinerary.yourItinerary : t.itinerary.preview}
              </h3>
              {itinerary && (
                <div className="flex gap-2">
                  <button className="p-2 text-gray-400 hover:text-primary transition-colors" title="Print"><FaPrint size={14} /></button>
                  <button className="p-2 text-gray-400 hover:text-primary transition-colors" title="Download"><FaDownload size={14} /></button>
                </div>
              )}
            </div>

            {itinerary ? (
              <DayList days={itinerary} />
            ) : (
              <>
                <DayList days={sampleDays} />
                <p className="text-center text-gray-400 text-sm pt-4">{t.itinerary.fillForm}</p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
