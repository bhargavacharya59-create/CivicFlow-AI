'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  User, Mail, Phone, MapPin, Lock,
  Eye, EyeOff, Zap, ArrowRight, CreditCard, CheckCircle, XCircle,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import toast, { Toaster } from 'react-hot-toast';
import { cn } from '@/lib/utils';
import { registerCitizen } from '@/lib/firebaseAuth';

type IdType = 'Aadhaar' | 'Passport' | 'Voter ID';

// ── Strict field rules ───────────────────────────────────────────────────────
const RULES = {
  phone: {
    validate: (v: string) => /^\d{10}$/.test(v),
    hint: 'Exactly 10 digits required',
  },
  password: {
    validate: (v: string) => v.length >= 8 && /[A-Z]/.test(v) && /[0-9]/.test(v),
    hint: 'Min 8 characters, 1 uppercase, 1 number',
  },
};

const ID_CONFIG: Record<IdType, {
  validate:    (v: string) => boolean;
  hint:        string;
  placeholder: string;
  maxLen:      number;
  clean:       (v: string) => string; // normalise before validate
}> = {
  'Aadhaar': {
    validate:    (v) => /^\d{12}$/.test(v),
    hint:        '12 digits, no spaces',
    placeholder: '123456789012',
    maxLen:      12,           // hard cap — no extras allowed
    clean:       (v) => v.replace(/\D/g, ''),
  },
  'Passport': {
    validate:    (v) => /^[A-Z][1-9][0-9]{7}$/.test(v.toUpperCase()),
    hint:        '1 letter + 7 digits, e.g. A1234567',
    placeholder: 'A1234567',
    maxLen:      8,
    clean:       (v) => v.toUpperCase(),
  },
  'Voter ID': {
    validate:    (v) => /^[A-Z]{3}[0-9]{7}$/.test(v.toUpperCase()),
    hint:        '3 letters + 7 digits, e.g. ABC1234567',
    placeholder: 'ABC1234567',
    maxLen:      10,
    clean:       (v) => v.toUpperCase(),
  },
};

function Field({ ok, err }: { ok: boolean; err: string }) {
  if (!ok && err) return <p className="text-xs text-red-500 mt-1 flex items-center gap-1"><XCircle size={11}/>{err}</p>;
  if (ok)         return <p className="text-xs text-green-600 mt-1 flex items-center gap-1"><CheckCircle size={11}/>Looks good</p>;
  return null;
}

const cities = ['Mumbai','Pune','Nagpur','Nashik','Aurangabad','Thane','Kolhapur'];

export default function RegisterPage() {
  const router = useRouter();

  const [idType, setIdType]   = useState<IdType>('Aadhaar');
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [touched, setTouch]   = useState<Record<string,boolean>>({});

  const [f, setF] = useState({
    name: '', email: '', phone: '', city: 'Mumbai',
    govId: '', password: '', confirmPassword: '',
  });

  const touch  = (k: string) => setTouch(t => ({ ...t, [k]: true }));
  const set    = (k: keyof typeof f) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setF(p => ({ ...p, [k]: e.target.value }));

  // ── Derived validation ──────────────────────────────────────────────────
  const idCfg    = ID_CONFIG[idType];
  const cleanId  = idCfg.clean(f.govId);
  const idOk     = f.govId.length > 0 && idCfg.validate(cleanId);
  const phoneOk  = RULES.phone.validate(f.phone);
  const pwdOk    = RULES.password.validate(f.password);
  const matchOk  = f.confirmPassword.length > 0 && f.password === f.confirmPassword;
  const canSubmit = f.name && f.email && phoneOk && idOk && pwdOk && matchOk;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouch({ name:true, email:true, phone:true, govId:true, password:true, confirmPassword:true });

    if (!canSubmit) { toast.error('Please fix the errors above'); return; }

    setLoading(true);
    try {
      await registerCitizen(f.name, f.email, f.password, f.phone, f.city);
      toast.success('Account created! Please sign in to continue.');
      router.push('/login');   // ← redirect to login, not dashboard
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code ?? '';
      const msgs: Record<string, string> = {
        'auth/email-already-in-use':   'Email already registered — please sign in instead.',
        'auth/invalid-email':           'Invalid email address.',
        'auth/weak-password':           'Password too weak — use at least 8 characters.',
        'auth/network-request-failed':  'Network error — check your connection.',
      };
      toast.error(msgs[code] ?? 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface dark:bg-slate-900 p-6 transition-colors">
      <Toaster position="top-right" />
      <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} className="w-full max-w-lg">

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-9 h-9 bg-primary-600 rounded-xl flex items-center justify-center">
            <Zap size={17} className="text-white"/>
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800 dark:text-white">Create Citizen Account</h1>
            <p className="text-sm text-slate-400">Join CivicFlow AI — report & track civic issues</p>
          </div>
        </div>

        <div className="card dark:bg-slate-800">
          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">
                Full Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/>
                <input required value={f.name} onChange={set('name')} onBlur={() => touch('name')}
                  className="input pl-8" placeholder="Your full name"/>
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">
                Email Address <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/>
                <input type="email" required value={f.email} onChange={set('email')} onBlur={() => touch('email')}
                  className="input pl-8" placeholder="your@email.com"/>
              </div>
            </div>

            {/* Phone — exactly 10 digits, strip non-digits, hard-cap at 10 */}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">
                Phone Number <span className="text-red-500">*</span>
                <span className="text-slate-400 dark:text-slate-500 font-normal ml-1">(10 digits)</span>
              </label>
              <div className="relative">
                <Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/>
                <input type="tel" required
                  value={f.phone}
                  onChange={e => {
                    const d = e.target.value.replace(/\D/g, '').slice(0, 10);
                    setF(p => ({ ...p, phone: d }));
                  }}
                  onBlur={() => touch('phone')}
                  className={cn('input pl-8 pr-14',
                    touched.phone && !phoneOk ? 'border-red-400' : '',
                    phoneOk ? 'border-green-400' : ''
                  )}
                  placeholder="10-digit mobile number"
                  maxLength={10}
                />
                <span className={cn('absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold',
                  phoneOk ? 'text-green-600' : 'text-slate-400')}>
                  {f.phone.length}/10
                </span>
              </div>
              {touched.phone && <Field ok={phoneOk} err={RULES.phone.hint} />}
            </div>

            {/* City */}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">City</label>
              <div className="relative">
                <MapPin size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/>
                <select value={f.city} onChange={set('city')} className="input pl-8 bg-white dark:bg-slate-800 appearance-none">
                  {cities.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>

            {/* ID Type selector + number */}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">
                Government ID <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-3 gap-2 mb-2">
                {(['Aadhaar','Passport','Voter ID'] as IdType[]).map(t => (
                  <button key={t} type="button"
                    onClick={() => { setIdType(t); setF(p => ({ ...p, govId:'' })); setTouch(t => ({ ...t, govId:false })); }}
                    className={cn(
                      'py-2 text-xs font-medium rounded-xl border transition-all',
                      idType === t ? 'border-primary-400 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300' : 'border-slate-200 dark:border-slate-600 text-slate-500 hover:border-primary-200'
                    )}>
                    {t}
                  </button>
                ))}
              </div>

              <div className="relative">
                <CreditCard size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/>
                <input
                  required
                  value={f.govId}
                  onChange={e => {
                    // For Aadhaar: only digits, hard cap at 12
                    let val = e.target.value;
                    if (idType === 'Aadhaar') val = val.replace(/\D/g, '').slice(0, 12);
                    else if (idType === 'Passport') val = val.toUpperCase().slice(0, 8);
                    else val = val.toUpperCase().slice(0, 10);
                    setF(p => ({ ...p, govId: val }));
                  }}
                  onBlur={() => touch('govId')}
                  className={cn('input pl-8',
                    touched.govId && !idOk && f.govId ? 'border-red-400' : '',
                    idOk ? 'border-green-400' : ''
                  )}
                  placeholder={idCfg.placeholder}
                  maxLength={idCfg.maxLen}
                  inputMode={idType === 'Aadhaar' ? 'numeric' : 'text'}
                />
              </div>
              {touched.govId && <Field ok={idOk} err={`Invalid ${idType}. ${idCfg.hint}`} />}
              <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">
                Used for verification only — not stored in our system
              </p>
            </div>

            {/* Password — rules: min 8, 1 uppercase, 1 number */}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">
                Password <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/>
                <input type={showPwd ? 'text' : 'password'} required
                  value={f.password} onChange={set('password')} onBlur={() => touch('password')}
                  className={cn('input pl-8 pr-9',
                    touched.password && !pwdOk ? 'border-red-400' : '',
                    pwdOk ? 'border-green-400' : ''
                  )}
                  placeholder="Min 8 chars, 1 uppercase, 1 number"
                />
                <button type="button" onClick={() => setShowPwd(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                  {showPwd ? <EyeOff size={14}/> : <Eye size={14}/>}
                </button>
              </div>
              {touched.password && <Field ok={pwdOk} err={RULES.password.hint} />}
              <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">
                Each email must have a unique password
              </p>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">
                Confirm Password <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/>
                <input type="password" required
                  value={f.confirmPassword} onChange={set('confirmPassword')}
                  onBlur={() => touch('confirmPassword')}
                  className={cn('input pl-8',
                    touched.confirmPassword && f.confirmPassword && !matchOk ? 'border-red-400' : '',
                    matchOk ? 'border-green-400' : ''
                  )}
                  placeholder="Repeat your password"
                />
              </div>
              {touched.confirmPassword && f.confirmPassword && (
                <Field ok={matchOk} err="Passwords do not match" />
              )}
            </div>

            {/* Submit */}
            <button type="submit" disabled={loading}
              className="btn-primary w-full justify-center py-3 mt-2 disabled:opacity-50">
              {loading
                ? <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/>
                    Creating account…
                  </span>
                : <span className="flex items-center gap-2">Create Account <ArrowRight size={15}/></span>}
            </button>
          </form>

          <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-4">
            Already have an account?{' '}
            <Link href="/login" className="text-primary-600 font-medium hover:text-primary-700">Sign in</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
