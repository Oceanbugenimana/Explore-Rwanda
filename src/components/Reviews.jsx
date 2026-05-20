import { useState } from 'react';
import { FaStar, FaRegStar, FaQuoteLeft, FaLock } from 'react-icons/fa';
import { initialReviews } from '../data';
import { useLang } from '../context/LanguageContext';

const locations = [
  'Volcanoes National Park', 'Nyungwe Forest',
  'Akagera National Park', 'Kigali', 'Lake Kivu',
];

const avatarColors = [
  'bg-primary', 'bg-accent', 'bg-purple-500', 'bg-pink-500',
  'bg-orange-500', 'bg-teal-500', 'bg-indigo-500', 'bg-rose-500',
];

function StarPicker({ value, onChange, disabled }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-1">
      {[1,2,3,4,5].map((star) => (
        <button key={star} type="button" disabled={disabled}
          onMouseEnter={() => !disabled && setHovered(star)}
          onMouseLeave={() => !disabled && setHovered(0)}
          onClick={() => !disabled && onChange(star)}
          className={`text-2xl transition-transform ${disabled ? 'cursor-default' : 'hover:scale-110'}`}>
          {star <= (hovered || value)
            ? <FaStar className="text-secondary" />
            : <FaRegStar className="text-gray-300" />}
        </button>
      ))}
    </div>
  );
}

export default function Reviews({ user, onAuthRequired }) {
  const { t } = useLang();
  const [reviews, setReviews] = useState(initialReviews);
  const [form, setForm] = useState({ location: locations[0], rating: 5, text: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.text.trim()) e.text = 'Review text is required.';
    else if (form.text.trim().length < 20) e.text = 'Review must be at least 20 characters.';
    else if (form.text.trim().length > 500) e.text = 'Review must be under 500 characters.';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!user) { onAuthRequired(); return; }
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setReviews([{
      id: Date.now(), name: user.name,
      date: new Date().toLocaleDateString('en-US', { year:'numeric', month:'long', day:'numeric' }),
      location: form.location, rating: form.rating,
      text: form.text.trim(), avatar: user.avatar,
    }, ...reviews]);
    setForm({ location: locations[0], rating: 5, text: '' });
    setErrors({});
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
  };

  const avgRating = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1);

  return (
    <section id="reviews" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">{t.reviews.badge}</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">{t.reviews.title}</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">{t.reviews.subtitle}</p>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex">{[1,2,3,4,5].map((s) => <FaStar key={s} className="text-secondary text-lg" />)}</div>
            <span className="text-2xl font-bold text-gray-900">{avgRating}</span>
            <span className="text-gray-400 text-sm">({reviews.length} reviews)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Form */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-4">{t.reviews.share}</h3>

            {!user && (
              <div className="mb-5 p-4 bg-primary-light border border-primary/20 rounded-xl flex items-start gap-3">
                <FaLock className="text-primary mt-0.5 flex-shrink-0" size={14} />
                <div>
                  <p className="text-sm font-semibold text-primary">{t.reviews.signInPrompt}</p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {t.reviews.signInDesc}{' '}
                    <button onClick={onAuthRequired} className="text-primary font-semibold hover:underline">
                      {t.reviews.signInLink}
                    </button>
                  </p>
                </div>
              </div>
            )}

            {user && (
              <div className="mb-5 flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 bg-primary">
                  {user.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{user.name}</p>
                  <p className="text-xs text-gray-400">{t.reviews.postingAs}</p>
                </div>
              </div>
            )}

            {submitted && (
              <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm font-medium flex items-center gap-2">
                <span>✓</span> {t.reviews.submitted}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">{t.reviews.locationReviewed}</label>
                <select value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })}
                  disabled={!user}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary text-sm outline-none bg-white disabled:bg-gray-50 disabled:text-gray-400">
                  {locations.map((l) => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">{t.reviews.rating}</label>
                <StarPicker value={form.rating} onChange={(r) => setForm({ ...form, rating: r })} disabled={!user} />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">{t.reviews.yourReview} *</label>
                <textarea value={form.text}
                  onChange={(e) => { setForm({ ...form, text: e.target.value }); if (errors.text) setErrors({}); }}
                  placeholder={user ? t.reviews.reviewPlaceholder : t.reviews.signInPrompt + '…'}
                  rows={4} disabled={!user}
                  className={`w-full px-4 py-3 rounded-xl border text-sm outline-none resize-none disabled:bg-gray-50 disabled:text-gray-400 ${
                    errors.text ? 'border-red-300 bg-red-50' : 'border-gray-200 focus:border-primary'
                  }`} />
                <div className="flex justify-between mt-1">
                  {errors.text ? <p className="text-red-500 text-xs">{errors.text}</p> : <span />}
                  <span className={`text-xs ${form.text.length > 450 ? 'text-orange-500' : 'text-gray-400'}`}>
                    {form.text.length}/500
                  </span>
                </div>
              </div>

              <button type="submit"
                className={`w-full py-3.5 rounded-xl font-semibold transition-all shadow-md ${
                  user ? 'bg-primary hover:bg-primary-dark text-white shadow-primary/20'
                       : 'bg-gray-100 text-gray-400 hover:bg-primary-light hover:text-primary'
                }`}>
                {user ? t.reviews.submit : t.reviews.signInSubmit}
              </button>
            </form>
          </div>

          {/* Review List */}
          <div className="space-y-4 max-h-[600px] overflow-y-auto pr-1 scrollbar-hide">
            {reviews.map((review, idx) => (
              <div key={review.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <FaQuoteLeft className="text-primary/20 text-3xl mb-3" />
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{review.text}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 ${avatarColors[idx % avatarColors.length]}`}>
                      {review.avatar}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 text-sm">{review.name}</div>
                      <div className="text-gray-400 text-xs">{review.location} · {review.date}</div>
                    </div>
                  </div>
                  <div className="flex">
                    {[1,2,3,4,5].map((s) => (
                      <FaStar key={s} className={s <= review.rating ? 'text-secondary text-sm' : 'text-gray-200 text-sm'} />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
