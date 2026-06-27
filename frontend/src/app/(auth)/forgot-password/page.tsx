'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mail, Zap, ArrowLeft, CheckCircle } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setSent(true);
    toast.success('Reset link sent!');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface p-6">
      <Toaster position="top-right" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm"
      >
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-primary-600 rounded-xl flex items-center justify-center">
            <Zap size={15} className="text-white" />
          </div>
          <span className="font-bold text-slate-800">CivicFlow AI</span>
        </div>

        <div className="card">
          {sent ? (
            <div className="text-center py-4">
              <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={32} className="text-green-500" />
              </div>
              <h2 className="text-lg font-semibold text-slate-800 mb-2">Check your email</h2>
              <p className="text-sm text-slate-500 leading-relaxed">
                We sent a password reset link to <strong>{email}</strong>
              </p>
              <Link href="/login" className="btn-primary inline-flex mt-6">
                <ArrowLeft size={15} /> Back to Login
              </Link>
            </div>
          ) : (
            <>
              <h2 className="text-lg font-semibold text-slate-800 mb-1">Reset password</h2>
              <p className="text-sm text-slate-500 mb-5">Enter your email and we&apos;ll send you a reset link.</p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Email address</label>
                  <div className="relative">
                    <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="email" required value={email}
                      onChange={e => setEmail(e.target.value)}
                      className="input pl-8" placeholder="you@city.gov.in"
                    />
                  </div>
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3">
                  {loading
                    ? <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending…
                      </span>
                    : 'Send Reset Link'
                  }
                </button>
              </form>
              <Link href="/login" className="flex items-center justify-center gap-1.5 text-sm text-slate-500 mt-4 hover:text-primary-600 transition">
                <ArrowLeft size={13} /> Back to login
              </Link>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}
