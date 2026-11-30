'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { formatRupiah, cn } from '@/lib/utils';
import { adjustWalletBalance } from '@/app/actions/wallet-actions';
import {
  PixelBankIcon,
  PixelPhoneIcon,
  PixelCoinIcon,
  PixelWrenchIcon,
  PixelCheckIcon,
  PixelCloseIcon,
} from '@/components/ui/pixel-icons';

interface WalletCardProps {
  name: string;
  type: string;
  balance: number;
  totalBalance?: number;
  color?: string;
}

function getAppBadgeStyle(name: string, type: string) {
  const lower = name.toLowerCase();
  if (lower.includes('livin') || lower.includes('mandiri')) {
    return { bg: '#E0F2FE', border: '#0284C7', text: '#0369A1', accent: '#0284C7', label: 'Bank App' };
  }
  if (lower.includes('gopay')) {
    return { bg: '#D1FAE5', border: '#10B981', text: '#047857', accent: '#10B981', label: 'E-Wallet' };
  }
  if (lower.includes('dana')) {
    return { bg: '#E0F2FE', border: '#0EA5E9', text: '#0369A1', accent: '#0EA5E9', label: 'E-Wallet' };
  }
  if (type === 'cash' || lower.includes('tunai')) {
    return { bg: '#FEF3C7', border: '#F59E0B', text: '#B45309', accent: '#F59E0B', label: 'Tunai' };
  }
  return { bg: '#E0F2FE', border: '#0EA5E9', text: '#0369A1', accent: '#0EA5E9', label: type };
}

function getWalletPixelIcon(type: string) {
  switch (type) {
    case 'bank':
      return PixelBankIcon;
    case 'e-wallet':
      return PixelPhoneIcon;
    default:
      return PixelCoinIcon;
  }
}

export default function WalletCard({
  name,
  type,
  balance,
  totalBalance = 0,
  color,
}: WalletCardProps) {
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [inputBalance, setInputBalance] = useState(balance.toString());
  const [saving, setSaving] = useState(false);
  const [errMsg, setErrMsg] = useState<string | null>(null);

  const Icon = getWalletPixelIcon(type);
  const style = getAppBadgeStyle(name, type);
  const accentColor = color ?? style.accent;
  const share =
    totalBalance > 0
      ? Math.max(0, Math.min(100, Math.round((balance / totalBalance) * 100)))
      : 0;

  async function handleSaveInitialBalance(e: React.FormEvent) {
    e.preventDefault();
    const parsed = parseInt(inputBalance, 10);
    if (isNaN(parsed) || parsed < 0) {
      setErrMsg('Masukkan nominal valid');
      return;
    }

    setSaving(true);
    setErrMsg(null);
    try {
      const res = await adjustWalletBalance(
        name,
        parsed,
        balance === 0 ? `Saldo awal ${name}` : `Penyesuaian saldo ${name}`
      );
      if (res.success) {
        setEditing(false);
        router.refresh();
      } else {
        setErrMsg(res.error ?? 'Gagal menyimpan');
      }
    } catch {
      setErrMsg('Gagal menghubungi server');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="bg-card pixel-box rounded-xl p-4 sm:p-5 flex flex-col justify-between transition-transform hover:-translate-y-0.5">
      <div>
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-10 h-10 rounded-lg border-2 flex items-center justify-center shrink-0"
              style={{
                backgroundColor: style.bg,
                borderColor: accentColor,
                color: accentColor,
              }}
            >
              <Icon className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-extrabold text-foreground truncate">{name}</p>
              <span
                className="inline-block text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-sm mt-0.5"
                style={{ backgroundColor: style.bg, color: style.text }}
              >
                {style.label}
              </span>
            </div>
          </div>

          {totalBalance > 0 && (
            <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-md bg-[#E0F2FE] text-[#0284C7] border border-[#7DD3FC] shrink-0">
              {share}%
            </span>
          )}
        </div>

        <p className="text-xl font-extrabold tracking-tight text-foreground tabular-nums">
          {formatRupiah(balance)}
        </p>

        {/* Pixel Progress Bar */}
        <div className="mt-3 h-2.5 w-full rounded-sm bg-[#E0F2FE] border border-[#7DD3FC] overflow-hidden p-0.5">
          <div
            className="h-full rounded-[1px] transition-all duration-500"
            style={{
              width: `${share}%`,
              backgroundColor: accentColor,
            }}
          />
        </div>
      </div>

      {/* Inline Initial Balance / Quick Edit */}
      <div className="mt-3.5 pt-3 border-t-2 border-[#E0F2FE]">
        {!editing ? (
          <button
            type="button"
            onClick={() => {
              setInputBalance(balance.toString());
              setErrMsg(null);
              setEditing(true);
            }}
            className={cn(
              'w-full flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded-lg text-xs font-bold border-2 transition-colors cursor-pointer',
              balance === 0
                ? 'bg-[#FEF3C7] border-[#F59E0B] text-[#B45309] hover:bg-[#FDE68A]'
                : 'bg-[#F0F9FF] border-[#7DD3FC] text-[#0284C7] hover:bg-[#E0F2FE]'
            )}
          >
            <PixelWrenchIcon className="w-3.5 h-3.5" />
            {balance === 0 ? 'Set Saldo Awal' : 'Edit Saldo'}
          </button>
        ) : (
          <form onSubmit={handleSaveInitialBalance} className="space-y-2">
            <input
              type="number"
              min="0"
              value={inputBalance}
              onChange={(e) => setInputBalance(e.target.value)}
              placeholder="Saldo Rp"
              autoFocus
              className="w-full px-2.5 py-1.5 text-sm font-bold rounded-md border-2 border-[#0284C7] bg-[#F8FCFF] text-foreground focus:outline-none"
            />
            {errMsg && <p className="text-[11px] font-bold text-[#F43F5E]">{errMsg}</p>}
            <div className="flex items-center gap-1.5">
              <button
                type="submit"
                disabled={saving}
                className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-md bg-[#10B981] text-white text-xs font-bold border-2 border-[#0F2942] cursor-pointer disabled:opacity-50"
              >
                <PixelCheckIcon className="w-3.5 h-3.5" />
                {saving ? '...' : 'Simpan'}
              </button>
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="p-1.5 rounded-md bg-rose-50 text-[#F43F5E] border-2 border-[#F43F5E] cursor-pointer"
                aria-label="Batal"
              >
                <PixelCloseIcon className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
