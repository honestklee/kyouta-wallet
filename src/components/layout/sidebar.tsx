'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { supabase } from '@/lib/supabase/client';
import { cn } from '@/lib/utils';
import {
  PixelSnowflakeIcon,
  PixelDashboardIcon,
  PixelWalletIcon,
  PixelSwapIcon,
  PixelBoltIcon,
  PixelLogoutIcon,
  PixelPlusIcon,
} from '@/components/ui/pixel-icons';

const navItems = [
  { href: '/', label: 'Dashboard', icon: PixelDashboardIcon },
  { href: '/wallets', label: 'Saldo Apps', icon: PixelWalletIcon },
  { href: '/transactions', label: 'Transaksi', icon: PixelSwapIcon },
];

export default function Sidebar() {
  const pathname = usePathname();

  async function handleLogout() {
    await supabase.auth.signOut();
    window.location.href = '/login';
  }

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 bg-card border-r-2 border-[#0284C7]">
        {/* Brand Header */}
        <div className="px-5 pt-6 pb-5 border-b-2 border-[#BAE6FD]">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-lg bg-[#E0F2FE] border-2 border-[#0284C7] shadow-[2px_2px_0px_0px_#0284C7] flex items-center justify-center text-[#0284C7] group-hover:scale-105 transition-transform">
              <PixelSnowflakeIcon className="w-7 h-7" />
            </div>
            <div>
              <span className="text-base font-extrabold tracking-tight text-foreground block leading-tight">
                KyoutaWallet
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0EA5E9] uppercase tracking-wider mt-0.5">
                ❄ Pixel Snow
              </span>
            </div>
          </Link>
        </div>

        {/* Quick Action CTA */}
        <div className="px-4 pt-5 pb-2">
          <Link
            href="/transactions?new=1"
            className="pixel-btn flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded-lg bg-[#0EA5E9] text-white text-sm font-bold"
          >
            <PixelPlusIcon className="w-4 h-4" />
            Catat Transaksi
          </Link>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-3 py-3 space-y-1.5">
          <p className="px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            Menu Utama
          </p>
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-bold transition-all',
                  isActive
                    ? 'bg-[#E0F2FE] text-[#0284C7] border-2 border-[#0284C7] shadow-[2px_2px_0px_0px_#7DD3FC]'
                    : 'text-muted-foreground hover:bg-[#F0F9FF] hover:text-[#0284C7] border-2 border-transparent'
                )}
              >
                <item.icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Webhook Auto-Sync Status Pill */}
        <div className="mx-3 mb-3 p-3.5 rounded-lg bg-[#FEF9C3] border-2 border-[#F59E0B] shadow-[2px_2px_0px_0px_#FDE047]">
          <div className="flex items-center gap-2 text-xs font-extrabold text-[#92400E]">
            <PixelBoltIcon className="w-4 h-4 text-[#F59E0B] shrink-0" />
            <span>Auto-Sync Aktif</span>
          </div>
          <p className="text-[11px] font-medium text-[#78350F] mt-1 leading-relaxed">
            Notif Livin&apos;, GoPay &amp; DANA otomatis tambah/kurangi saldo!
          </p>
        </div>

        {/* Logout */}
        <div className="px-3 pb-5 pt-2 border-t-2 border-[#BAE6FD]">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-bold text-muted-foreground hover:bg-rose-50 hover:text-[#F43F5E] transition-colors w-full cursor-pointer"
          >
            <PixelLogoutIcon className="w-4 h-4" />
            Keluar
          </button>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="md:hidden fixed top-0 inset-x-0 z-40 h-14 bg-card/95 backdrop-blur-sm border-b-2 border-[#0284C7] px-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-md bg-[#E0F2FE] border-2 border-[#0284C7] flex items-center justify-center text-[#0284C7]">
            <PixelSnowflakeIcon className="w-5 h-5" />
          </div>
          <span className="font-extrabold text-sm tracking-tight text-foreground">
            KyoutaWallet
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <Link
            href="/transactions?new=1"
            className="pixel-btn inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-[#0EA5E9] text-white text-xs font-bold"
          >
            <PixelPlusIcon className="w-3.5 h-3.5" />
            Catat
          </Link>
          <button
            onClick={handleLogout}
            aria-label="Keluar"
            className="p-2 rounded-md border-2 border-transparent text-muted-foreground hover:text-[#F43F5E] transition-colors"
          >
            <PixelLogoutIcon className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-card border-t-2 border-[#0284C7] px-2 py-1.5 flex items-center justify-around">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex flex-col items-center gap-1 px-4 py-1.5 rounded-lg text-[11px] font-bold transition-colors',
                isActive ? 'text-[#0284C7]' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <div
                className={cn(
                  'p-1.5 rounded-md transition-colors',
                  isActive && 'bg-[#E0F2FE] border border-[#0284C7]'
                )}
              >
                <item.icon className="w-4 h-4" />
              </div>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
