'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, Mail, Lock, Zap, ArrowRight, User, Shield, Info } from 'lucide-react';
import { useRouter } from 'next/navigation';
import toast, { Toaster } from 'react-hot-toast';
import { cn } from '@/lib/utils';
import { loginCitizen } from '@/lib/firebaseAuth';
import { useAuthStore } from '@/store/authStore';

type Role    = 'citizen' | 'government';
type GovRole = 'commissioner' | 'chief-secretary' | 'disaster-officer' | 'dept-head';

const govRoles: { id: GovRole; label: string }[] = [
  { id: 'commissioner',    label: 'Municipal Commissioner' },
  { id: 'chief-secretary', label: 'Chief Secretary' },
  { id: 'disaster-officer',label: 'Disaster Management Officer' },
  { id: 'dept-head',       label: 'Department Head' },
];

// Human-readable Firebase error messages
function authErrorMsg(code: string): string {
  const map: Record<string, string> = {
    'auth/user-not-found':         'No account found with this email. Please register first.',
    'auth/invalid-credential':     'No account found with this email. Please register first.',
    'auth/wrong-password':         'Incorrect password. Please try again.',
    'auth/invalid-email':          'Invalid email address.',
    'auth/too-many-requests':      'Too many attempts. Please wait a few minutes.',
    'auth/network-request-failed': 'Network error — check your internet connection.',
    'auth/user-disabled':          'This account has been disabled.',
  };
  return map[code] ?? 'Login failed. Please try again.';
}

export default function LoginPage() {
  const router = useRouter();
  const setUser = useAuthStore(s => s.setUser);

  const [role,     setRole]    = useState<Role>('citizen');
  const [showPwd,  setShowPwd] = useState(false);
  const [loading,  setLoading] = useState(false);
  const [govRole,  setGovRole] = useState<GovRole>('commissioner');
  const [email,    setEmail]   = useState('');
  const [password, setPassword]= useState('');

  // ── Citizen login — email + password only ──────────────────────────────
  const handleCitizenLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      toast.error('Please enter your email and password');
      return;
    }
    setLoading(true);
    try {
      const profile = await loginCitizen(email.trim(), password);
      setUser(profile);
      toast.success('Welcome back! 👋');
      router.push('/citizen/dashboard');
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code ?? '';
      toast.error(authErrorMsg(code));
    } finally {
      setLoading(false);
    }
  };



  // ── Government login — fixed admin credentials ─────────────────────────
  const GOV_EMAIL = 'admin123@gmail.com';
  const GOV_PASSWORD = 'admin@123';

  const handleGovLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      toast.error('Please enter your email and password');
      return;
    }
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    if (email.trim() === GOV_EMAIL && password === GOV_PASSWORD) {
      toast.success(`Welcome, ${govRoles.find(g => g.id === govRole)?.label}!`);
      router.push('/gov/dashboard');
    } else {
      toast.error('Invalid credentials. Please use the admin credentials shown below.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex bg-surface dark:bg-slate-900 transition-colors">
      <Toaster position="top-right" />

      {/* ── Left panel ──────────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity:0, x:-40 }} animate={{ opacity:1, x:0 }} transition={{ duration:0.5 }}
        className="hidden lg:flex flex-col justify-between flex-1 relative overflow-hidden p-12
                   bg-gradient-to-br from-slate-900 via-primary-900 to-blue-900"
      >
        <div className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage:'linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.04) 1px,transparent 1px)', backgroundSize:'48px 48px' }} />

        <div className="flex items-center gap-3 relative z-10">
          <div className="w-10 h-10 bg-white/15 rounded-xl flex items-center justify-center backdrop-blur">
            <Zap size={20} className="text-white"/>
          </div>
          <span className="text-white font-bold text-xl">CivicFlow AI</span>
        </div>

        <div className="relative z-10 space-y-5">
          <h2 className="text-4xl font-bold text-white leading-tight mb-6">
            Smart Governance<br/>
            <span className="text-blue-300">for Every Citizen</span>
          </h2>
          {[
            { icon:User,   title:'Citizen Portal',    sub:'Report issues · Track status · Share location',   color:'from-blue-500/30 to-blue-600/10',   border:'border-blue-400/30' },
            { icon:Shield, title:'Government Portal', sub:'Command dashboard · AI insights · Deploy teams', color:'from-indigo-500/30 to-indigo-600/10', border:'border-indigo-400/30' },
          ].map(({ icon:Icon, title, sub, color, border }) => (
            <div key={title} className={cn('flex items-start gap-4 p-4 rounded-2xl bg-gradient-to-r border backdrop-blur-sm', color, border)}>
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                <Icon size={18} className="text-white"/>
              </div>
              <div>
                <p className="text-white font-semibold">{title}</p>
                <p className="text-blue-200 text-xs mt-0.5">{sub}</p>
              </div>
            </div>
          ))}
          <div className="grid grid-cols-3 gap-3 mt-2">
            {[['2,847','Reports filed'],['94%','AI accuracy'],['2.4h','Avg resolve']].map(([v,l]) => (
              <div key={l} className="bg-white/8 rounded-xl p-3 text-center border border-white/10">
                <p className="text-white font-bold text-lg">{v}</p>
                <p className="text-blue-300 text-[10px] mt-0.5">{l}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-blue-400/50 text-xs relative z-10">© 2025 CivicFlow AI · Built for Smart Cities</p>
      </motion.div>

      {/* ── Right panel ─────────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity:0, x:40 }} animate={{ opacity:1, x:0 }} transition={{ duration:0.5 }}
        className="flex-1 flex items-center justify-center p-8"
      >
        <div className="w-full max-w-sm">
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-6 lg:hidden">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <Zap size={16} className="text-white"/>
            </div>
            <span className="font-bold text-slate-800 dark:text-white">CivicFlow AI</span>
          </div>

          <h1 className="text-2xl font-bold text-slate-800 dark:text-white mb-1">Sign in</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">Select your role to continue</p>

          {/* Role toggle */}
          <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl mb-5">
            {(['citizen','government'] as Role[]).map(r => (
              <button key={r} type="button" onClick={() => { setRole(r); setEmail(''); setPassword(''); }}
                className={cn(
                  'flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all',
                  role === r ? 'bg-white dark:bg-slate-700 text-primary-700 dark:text-primary-300 shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                )}>
                {r === 'citizen' ? <User size={14}/> : <Shield size={14}/>}
                {r === 'citizen' ? 'Citizen' : 'Government'}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {/* ─── CITIZEN ──────────────────────────────────────────────── */}
            {role === 'citizen' && (
              <motion.form key="citizen"
                initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-8 }}
                transition={{ duration:0.18 }}
                onSubmit={handleCitizenLogin}
                className="space-y-4"
              >
                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/>
                    <input type="email" required
                      value={email} onChange={e => setEmail(e.target.value)}
                      className="input pl-8" placeholder="your@email.com" autoComplete="email"/>
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/>
                    <input type={showPwd ? 'text' : 'password'} required
                      value={password} onChange={e => setPassword(e.target.value)}
                      className="input pl-8 pr-10" placeholder="••••••••" autoComplete="current-password"/>
                    <button type="button" onClick={() => setShowPwd(v => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                      {showPwd ? <EyeOff size={15}/> : <Eye size={15}/>}
                    </button>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Link href="/forgot-password" className="text-xs text-primary-600 hover:text-primary-700 font-medium">
                    Forgot password?
                  </Link>
                </div>

                <button type="submit" disabled={loading}
                  className="btn-primary w-full justify-center py-3 disabled:opacity-50">
                  {loading
                    ? <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/>
                        Signing in…
                      </span>
                    : <span className="flex items-center gap-2">Sign In <ArrowRight size={15}/></span>}
                </button>



                {/* Register link */}
                <div className="text-center pt-1">
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Don&apos;t have an account?{' '}
                    <Link href="/register" className="text-primary-600 font-semibold hover:text-primary-700">
                      Create Account →
                    </Link>
                  </p>
                </div>
              </motion.form>
            )}

            {/* ─── GOVERNMENT ────────────────────────────────────────────── */}
            {role === 'government' && (
              <motion.form key="government"
                initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-8 }}
                transition={{ duration:0.18 }}
                onSubmit={handleGovLogin}
                className="space-y-4"
              >
                {/* Role selector */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-2">
                    Your Role
                  </label>
                  <div className="space-y-2">
                    {govRoles.map(gr => (
                      <label key={gr.id} className={cn(
                        'flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all',
                        govRole === gr.id
                          ? 'border-primary-400 bg-primary-50 dark:bg-primary-900/30'
                          : 'border-slate-200 dark:border-slate-600 hover:border-primary-200'
                      )}>
                        <input type="radio" name="govRole" value={gr.id} checked={govRole === gr.id}
                          onChange={() => setGovRole(gr.id)} className="accent-primary-600"/>
                        <div className="flex items-center gap-2">
                          <Shield size={14} className={govRole === gr.id ? 'text-primary-600' : 'text-slate-400'}/>
                          <span className={cn('text-sm font-medium',
                            govRole === gr.id ? 'text-primary-700 dark:text-primary-300' : 'text-slate-600 dark:text-slate-300')}>
                            {gr.label}
                          </span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">
                    Official Email
                  </label>
                  <div className="relative">
                    <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/>
                    <input type="email" required value={email} onChange={e => setEmail(e.target.value)}
                      className="input pl-8" placeholder="you@gov.in"/>
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/>
                    <input type={showPwd ? 'text' : 'password'} required
                      value={password} onChange={e => setPassword(e.target.value)}
                      className="input pl-8 pr-10" placeholder="••••••••"/>
                    <button type="button" onClick={() => setShowPwd(v => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                      {showPwd ? <EyeOff size={15}/> : <Eye size={15}/>}
                    </button>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Link href="/forgot-password" className="text-xs text-primary-600 hover:text-primary-700 font-medium">
                    Forgot password?
                  </Link>
                </div>

                <button type="submit" disabled={loading}
                  className="btn-primary w-full justify-center py-3 disabled:opacity-50">
                  {loading
                    ? <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/>
                        Signing in…
                      </span>
                    : <span className="flex items-center gap-2">Sign In <ArrowRight size={15}/></span>}
                </button>

                {/* Admin credentials hint */}
                <div className="rounded-xl border border-primary-200 dark:border-primary-700 bg-primary-50/60 dark:bg-primary-900/30 p-3.5">
                  <div className="flex items-start gap-2">
                    <Info size={15} className="text-primary-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold text-primary-700 dark:text-primary-300 mb-1.5">Default Admin Credentials</p>
                      <div className="space-y-1">
                        <p className="text-xs text-primary-600 dark:text-primary-400">
                          <span className="font-medium">Email:</span> admin123@gmail.com
                        </p>
                        <p className="text-xs text-primary-600 dark:text-primary-400">
                          <span className="font-medium">Password:</span> admin@123
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
