import { useState, useEffect } from 'react';
import {
  FaTimes, FaMountain, FaEye, FaEyeSlash,
  FaCheckCircle, FaExclamationCircle, FaUser, FaEnvelope, FaLock,
} from 'react-icons/fa';
import { useAuth, validateSignup, validateLogin } from '../hooks/useAuth';
import { useLang } from '../context/LanguageContext';

function PasswordStrength({ password, t }) {
  if (!password) return null;
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  const colors = ['bg-red-400', 'bg-orange-400', 'bg-yellow-400', 'bg-green-500'];
  const labels = ['Weak', 'Fair', 'Good', 'Strong'];
  const textColors = ['text-red-500', 'text-orange-500', 'text-yellow-600', 'text-green-600'];
  const idx = Math.max(0, score - 1);
  return (
    <div className="mt-2">
      <div className="flex gap-1 mb-1">
        {[1,2,3,4].map((i) => (
          <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-300 ${i <= score ? colors[idx] : 'bg-gray-200'}`} />
        ))}
      </div>
      <p className={`text-xs font-medium ${textColors[idx]}`}>{labels[idx]} password</p>
    </div>
  );
}

function Field({ icon: Icon, label, error, children }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-1.5">{label}</label>
      <div className="relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
          <Icon size={14} />
        </div>
        {children}
        {error && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-red-400">
            <FaExclamationCircle size={14} />
          </div>
        )}
      </div>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}

export default function AuthModal({ mode, onClose, onAuthSuccess }) {
  const { signup, login } = useAuth();
  const { t } = useLang();
  const ta = t.auth;

  const [activeMode, setActiveMode] = useState(mode);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const set = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
    if (serverError) setServerError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setServerError('');
    const errs = activeMode === 'signup' ? validateSignup(form) : validateLogin(form);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => {
      const result = activeMode === 'signup'
        ? signup({ name: form.name, email: form.email, password: form.password })
        : login({ email: form.email, password: form.password });
      setLoading(false);
      if (!result.success) { setServerError(result.error); return; }
      setSuccess(true);
      setTimeout(() => { onAuthSuccess?.(); onClose(); }, 1400);
    }, 700);
  };

  const switchMode = (m) => {
    setActiveMode(m);
    setErrors({});
    setServerError('');
    setSuccess(false);
    setForm({ name: '', email: '', password: '', confirm: '' });
  };

  const inputBase = (hasError) =>
    `w-full pl-9 pr-10 py-3 rounded-xl border text-sm outline-none transition-all duration-200 ${
      hasError
        ? 'border-red-300 bg-red-50 focus:border-red-400 focus:ring-2 focus:ring-red-100'
        : 'border-gray-200 bg-white focus:border-primary focus:ring-2 focus:ring-primary/10'
    }`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden"
        style={{ animation: 'modalIn 0.2s ease-out' }}
        onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div className="bg-gradient-to-br from-primary via-primary to-primary-dark p-6 text-white relative overflow-hidden">
          <div className="absolute -top-6 -right-6 w-24 h-24 bg-white/10 rounded-full" />
          <div className="absolute -bottom-8 -left-4 w-32 h-32 bg-white/5 rounded-full" />
          <button onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors z-10"
            aria-label="Close">
            <FaTimes size={13} />
          </button>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center">
                <FaMountain className="text-primary-dark text-sm" />
              </div>
              <span className="font-semibold text-sm opacity-90">Explore Rwanda</span>
            </div>
            <h2 className="text-2xl font-bold leading-tight">
              {activeMode === 'login' ? ta.welcomeBack : ta.joinUs}
            </h2>
            <p className="text-white/70 text-sm mt-1">
              {activeMode === 'login' ? ta.signInDesc : ta.signUpDesc}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-100 bg-gray-50">
          {[{ key: 'login', label: ta.signIn }, { key: 'signup', label: ta.signUp }].map(({ key, label }) => (
            <button key={key} onClick={() => switchMode(key)}
              className={`flex-1 py-3.5 text-sm font-semibold transition-all ${
                activeMode === key ? 'text-primary bg-white border-b-2 border-primary' : 'text-gray-400 hover:text-gray-600'
              }`}>
              {label}
            </button>
          ))}
        </div>

        <div className="p-6">
          {success ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaCheckCircle className="text-green-500 text-3xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {activeMode === 'login' ? ta.signedIn : ta.accountCreated}
              </h3>
              <p className="text-gray-500 text-sm">
                {activeMode === 'login' ? ta.welcomeMsg : ta.welcomeNewMsg}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {serverError && (
                <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl">
                  <FaExclamationCircle className="flex-shrink-0" size={14} />
                  {serverError}
                </div>
              )}

              {activeMode === 'signup' && (
                <Field icon={FaUser} label={ta.fullName} error={errors.name}>
                  <input type="text" value={form.name} onChange={set('name')}
                    placeholder={ta.namePlaceholder} autoComplete="name"
                    className={inputBase(!!errors.name)} />
                </Field>
              )}

              <Field icon={FaEnvelope} label={ta.email} error={errors.email}>
                <input type="email" value={form.email} onChange={set('email')}
                  placeholder={ta.emailPlaceholder} autoComplete="email"
                  className={inputBase(!!errors.email)} />
              </Field>

              <Field icon={FaLock} label={ta.password} error={errors.password}>
                <input type={showPassword ? 'text' : 'password'} value={form.password}
                  onChange={set('password')} placeholder="••••••••"
                  autoComplete={activeMode === 'login' ? 'current-password' : 'new-password'}
                  className={inputBase(!!errors.password) + ' pr-10'} />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label={showPassword ? 'Hide' : 'Show'}>
                  {showPassword ? <FaEyeSlash size={14} /> : <FaEye size={14} />}
                </button>
                {activeMode === 'signup' && <PasswordStrength password={form.password} t={t} />}
              </Field>

              {activeMode === 'signup' && (
                <Field icon={FaLock} label={ta.confirmPassword} error={errors.confirm}>
                  <input type={showConfirm ? 'text' : 'password'} value={form.confirm}
                    onChange={set('confirm')} placeholder="••••••••" autoComplete="new-password"
                    className={inputBase(!!errors.confirm) + ' pr-10'} />
                  <button type="button" onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors">
                    {showConfirm ? <FaEyeSlash size={14} /> : <FaEye size={14} />}
                  </button>
                </Field>
              )}

              {activeMode === 'login' && (
                <div className="text-right -mt-1">
                  <button type="button" className="text-primary text-xs font-medium hover:underline">
                    {ta.forgotPassword}
                  </button>
                </div>
              )}

              {activeMode === 'signup' && (
                <ul className="text-xs text-gray-400 space-y-1 bg-gray-50 rounded-xl p-3">
                  {[
                    { rule: form.password.length >= 8, text: 'At least 8 characters' },
                    { rule: /[A-Z]/.test(form.password), text: 'One uppercase letter' },
                    { rule: /[0-9]/.test(form.password), text: 'One number' },
                  ].map(({ rule, text }) => (
                    <li key={text} className={`flex items-center gap-2 transition-colors ${rule ? 'text-green-600' : ''}`}>
                      <span className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center flex-shrink-0 text-[9px] ${
                        rule ? 'bg-green-500 border-green-500 text-white' : 'border-gray-300'
                      }`}>{rule ? '✓' : ''}</span>
                      {text}
                    </li>
                  ))}
                </ul>
              )}

              <button type="submit" disabled={loading}
                className="w-full bg-primary hover:bg-primary-dark text-white py-3.5 rounded-xl font-semibold transition-all shadow-md shadow-primary/20 disabled:opacity-60 flex items-center justify-center gap-2 mt-2">
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    {activeMode === 'login' ? ta.signingIn : ta.creatingAccount}
                  </>
                ) : (
                  activeMode === 'login' ? ta.signIn : ta.createAccount
                )}
              </button>

              <p className="text-center text-gray-400 text-xs pt-1">
                {activeMode === 'login' ? ta.noAccount + ' ' : ta.hasAccount + ' '}
                <button type="button"
                  onClick={() => switchMode(activeMode === 'login' ? 'signup' : 'login')}
                  className="text-primary font-semibold hover:underline">
                  {activeMode === 'login' ? ta.signUpFree : ta.signIn}
                </button>
              </p>
            </form>
          )}
        </div>
      </div>
      <style>{`
        @keyframes modalIn {
          from { opacity:0; transform:scale(.95) translateY(8px); }
          to   { opacity:1; transform:scale(1) translateY(0); }
        }
      `}</style>
    </div>
  );
}
