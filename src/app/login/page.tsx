'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase/client';
import {
  PixelSnowflakeIcon,
  PixelSnowPattern,
  PixelMailIcon,
  PixelLockIcon,
  PixelEyeIcon,
  PixelShieldIcon,
  PixelArrowUpIcon,
} from '@/components/ui/pixel-icons';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<'login' | 'register'>('login');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (mode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
      }
      window.location.href = '/';
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      <div className="pointer-events-none fixed inset-0 text-[#38BDF8]/30">
        <PixelSnowPattern />
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Brand Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-card border-2 border-[#0284C7] shadow-[4px_4px_0px_0px_#38BDF8] mb-4 text-[#0EA5E9] animate-pixel-float">
            <PixelSnowflakeIcon className="w-10 h-10" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-foreground">KyoutaWallet</h1>
          <p className="text-sm font-medium text-muted-foreground mt-1">
            ❄ Dompet Pixel Cerdas • Livin&apos;, GoPay &amp; DANA
          </p>
        </div>

        {/* Auth Card */}
        <div className="bg-card pixel-box rounded-xl p-6 sm:p-8">
          {/* Mode Switcher */}
          <div className="grid grid-cols-2 gap-2 p-1.5 rounded-lg bg-[#E0F2FE] border-2 border-[#7DD3FC] mb-6">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError(null);
              }}
              className={`py-2 text-sm font-bold rounded-md transition-all cursor-pointer ${
                mode === 'login'
                  ? 'bg-white text-[#0284C7] border-2 border-[#0284C7] shadow-[2px_2px_0px_0px_#7DD3FC]'
                  : 'text-[#0369A1] hover:text-foreground'
              }`}
            >
              Masuk
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError(null);
              }}
              className={`py-2 text-sm font-bold rounded-md transition-all cursor-pointer ${
                mode === 'register'
                  ? 'bg-white text-[#0284C7] border-2 border-[#0284C7] shadow-[2px_2px_0px_0px_#7DD3FC]'
                  : 'text-[#0369A1] hover:text-foreground'
              }`}
            >
              Daftar Baru
            </button>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-lg bg-rose-50 border-2 border-[#F43F5E] text-[#F43F5E] text-sm font-semibold">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
                Email
              </label>
              <div className="relative">
                <PixelMailIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#0EA5E9]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  required
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border-2 border-[#7DD3FC] bg-[#F8FCFF] text-foreground font-medium placeholder:text-muted-foreground/60 focus:outline-none focus:border-[#0284C7]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
                Password
              </label>
              <div className="relative">
                <PixelLockIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#0EA5E9]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimal 6 karakter"
                  required
                  minLength={6}
                  className="w-full pl-10 pr-10 py-2.5 rounded-lg border-2 border-[#7DD3FC] bg-[#F8FCFF] text-foreground font-medium placeholder:text-muted-foreground/60 focus:outline-none focus:border-[#0284C7]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#0EA5E9] hover:text-[#0284C7] cursor-pointer"
                >
                  <PixelEyeIcon className="w-4 h-4" />
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="pixel-btn w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#0EA5E9] text-white font-bold disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer mt-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <PixelArrowUpIcon className="w-4 h-4 rotate-90" />
                  {mode === 'login' ? 'Masuk ke KyoutaWallet' : 'Buat Akun'}
                </>
              )}
            </button>
          </form>

          <div className="mt-5 pt-4 border-t-2 border-[#E0F2FE] flex items-center justify-center gap-1.5 text-xs font-semibold text-muted-foreground">
            <PixelShieldIcon className="w-4 h-4 text-[#10B981]" />
            <span>Single-user private ledger • Supabase Auth</span>
          </div>
        </div>
      </div>
    </div>
  );
}
