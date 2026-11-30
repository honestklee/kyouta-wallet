'use client';

import { useState } from 'react';
import { formatRupiah, cn } from '@/lib/utils';
import { adjustWalletBalance } from '@/app/actions/wallet-actions';
import { useRouter } from 'next/navigation';
import {
  PixelBankIcon,
  PixelPhoneIcon,
  PixelCoinIcon,
  PixelWrenchIcon,
  PixelCheckIcon,
  PixelCloseIcon,
  PixelSnowflakeIcon,
  PixelSnowPattern,
  PixelBoltIcon,
} from '@/components/ui/pixel-icons';

interface WalletData {
  id: string;
  name: string;
  type: string;
  balance: number;
  icon?: string;
  color?: string;
  updated_at: string;
}

interface WalletsClientProps {
  initialWallets: WalletData[];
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

function getTypeLabel(type: string) {
  switch (type) {
    case 'bank':
      return 'Bank App';
    case 'e-wallet':
      return 'E-Wallet';
    default:
      return 'Tunai';
  }
}

export default function WalletsClient({ initialWallets }: WalletsClientProps) {
  const router = useRouter();
  const [adjustingId, setAdjustingId] = useState<string | null>(null);
  const [newBalance, setNewBalance] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  async function handleAdjust(walletName: string, currentBalance: number) {
    setLoading(true);
    setMessage(null);
    try {
      const parsed = parseInt(newBalance, 10);
      if (isNaN(parsed) || parsed < 0) {
        setMessage({ type: 'error', text: 'Masukkan nominal saldo yang valid' });
        setLoading(false);
        return;
      }

      const defaultDesc =
        currentBalance === 0
          ? `Saldo awal ${walletName}`
          : `Penyesuaian saldo manual ${walletName}`;

      const result = await adjustWalletBalance(walletName, parsed, description || defaultDesc);
      if (result.success) {
        setMessage({
          type: 'success',
          text: `Saldo ${walletName} berhasil disimpan! (${formatRupiah(parsed)})`,
        });
        setAdjustingId(null);
        setNewBalance('');
        setDescription('');
        router.refresh();
      } else {
        setMessage({ type: 'error', text: result.error ?? 'Gagal menyimpan saldo' });
      }
    } catch {
      setMessage({ type: 'error', text: 'Terjadi kesalahan saat menyimpan saldo' });
    } finally {
      setLoading(false);
    }
  }

  const totalBalance = initialWallets.reduce((sum, w) => sum + w.balance, 0);

  return (
    <div className="space-y-5">
      {message && (
        <div
          className={cn(
            'p-3.5 rounded-xl text-sm font-bold border-2',
            message.type === 'success'
              ? 'bg-emerald-50 border-[#10B981] text-[#047857]'
              : 'bg-rose-50 border-[#F43F5E] text-[#F43F5E]'
          )}
        >
          {message.text}
        </div>
      )}

      {/* Total Balance Banner */}
      <div className="relative overflow-hidden rounded-xl pixel-snow-hero text-white p-6 sm:p-7">
        <div className="pointer-events-none absolute inset-0 text-white/25">
          <PixelSnowPattern />
        </div>
        <div className="pointer-events-none absolute right-5 bottom-3 text-white/30 animate-pixel-float">
          <PixelSnowflakeIcon className="w-20 h-20" />
        </div>
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#FEF08A]">
              ❄ Total Saldo Semua Aplikasi
            </p>
            <p className="text-3xl sm:text-4xl font-extrabold mt-1.5 tabular-nums">
              {formatRupiah(totalBalance)}
            </p>
          </div>
          <div className="text-xs font-bold text-[#0F2942] bg-[#FEF9C3] border-2 border-[#0F2942] rounded-lg px-3.5 py-2.5 shadow-[3px_3px_0px_0px_#0F2942] max-w-xs">
            <div className="flex items-center gap-1.5 mb-0.5">
              <PixelBoltIcon className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>Flow Otomatis Aktif</span>
            </div>
            <p className="text-[11px] font-medium text-[#78350F]">
              Isi saldo awal di bawah. Notif masuk (+) atau keluar (-) akan otomatis mengubah saldo.
            </p>
          </div>
        </div>
      </div>

      {/* Wallet Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {initialWallets.map((wallet) => {
          const Icon = getWalletPixelIcon(wallet.type);
          const isAdjusting = adjustingId === wallet.id;
          const accentColor = wallet.color ?? '#0EA5E9';
          const share =
            totalBalance > 0
              ? Math.max(0, Math.min(100, Math.round((wallet.balance / totalBalance) * 100)))
              : 0;

          const parsedNew = parseInt(newBalance, 10);
          const liveDiff = !isNaN(parsedNew) ? parsedNew - wallet.balance : null;

          return (
            <div
              key={wallet.id}
              className={cn(
                'bg-card pixel-box rounded-xl p-6 space-y-4 transition-all',
                isAdjusting && 'ring-2 ring-[#FACC15]'
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div
                    className="w-12 h-12 rounded-lg border-2 flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: `${accentColor}1A`,
                      borderColor: accentColor,
                      color: accentColor,
                    }}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-extrabold text-foreground">{wallet.name}</h3>
                      {totalBalance > 0 && (
                        <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-md bg-[#E0F2FE] text-[#0284C7] border border-[#7DD3FC]">
                          {share}%
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-semibold text-muted-foreground mt-0.5">
                      {getTypeLabel(wallet.type)}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    if (isAdjusting) {
                      setAdjustingId(null);
                    } else {
                      setAdjustingId(wallet.id);
                      setNewBalance(wallet.balance.toString());
                      setDescription('');
                    }
                  }}
                  className={cn(
                    'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold border-2 transition-colors cursor-pointer',
                    isAdjusting
                      ? 'bg-rose-50 border-[#F43F5E] text-[#F43F5E]'
                      : wallet.balance === 0
                      ? 'bg-[#FEF3C7] border-[#F59E0B] text-[#B45309] hover:bg-[#FDE68A]'
                      : 'bg-[#E0F2FE] border-[#0284C7] text-[#0284C7] hover:bg-[#BAE6FD]'
                  )}
                >
                  {isAdjusting ? (
                    <>
                      <PixelCloseIcon className="w-3.5 h-3.5" />
                      Batal
                    </>
                  ) : (
                    <>
                      <PixelWrenchIcon className="w-3.5 h-3.5" />
                      {wallet.balance === 0 ? 'Set Saldo Awal' : 'Sesuaikan Saldo'}
                    </>
                  )}
                </button>
              </div>

              <div>
                <p className="text-2xl font-extrabold text-foreground tabular-nums">
                  {formatRupiah(wallet.balance)}
                </p>
                <div className="mt-3 h-2.5 w-full rounded-sm bg-[#E0F2FE] border border-[#7DD3FC] overflow-hidden p-0.5">
                  <div
                    className="h-full rounded-[1px] transition-all duration-500"
                    style={{ width: `${share}%`, backgroundColor: accentColor }}
                  />
                </div>
              </div>

              {isAdjusting && (
                <div className="border-t-2 border-[#E0F2FE] pt-4 space-y-3">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-xs font-extrabold uppercase tracking-wider text-[#0369A1]">
                        {wallet.balance === 0 ? 'Saldo Awal (Rp)' : 'Saldo Baru (Rp)'}
                      </label>
                      {liveDiff !== null && liveDiff !== 0 && (
                        <span
                          className={cn(
                            'text-xs font-extrabold tabular-nums',
                            liveDiff > 0 ? 'text-[#10B981]' : 'text-[#F43F5E]'
                          )}
                        >
                          Selisih: {liveDiff > 0 ? '+' : ''}
                          {formatRupiah(liveDiff)}
                        </span>
                      )}
                    </div>
                    <input
                      type="number"
                      min="0"
                      value={newBalance}
                      onChange={(e) => setNewBalance(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border-2 border-[#0284C7] bg-[#F8FCFF] text-foreground font-bold focus:outline-none"
                      placeholder="Contoh: 500000"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-[#0369A1] mb-1">
                      Keterangan (opsional)
                    </label>
                    <input
                      type="text"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border-2 border-[#7DD3FC] bg-[#F8FCFF] text-foreground font-medium focus:outline-none focus:border-[#0284C7]"
                      placeholder={
                        wallet.balance === 0
                          ? `Saldo awal ${wallet.name}`
                          : 'Misal: Cek saldo di aplikasi'
                      }
                    />
                  </div>
                  <button
                    onClick={() => handleAdjust(wallet.name, wallet.balance)}
                    disabled={loading || newBalance === ''}
                    className="pixel-btn w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#10B981] text-white text-sm font-extrabold disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <PixelCheckIcon className="w-4 h-4" />
                    {loading ? 'Menyimpan...' : 'Simpan Saldo'}
                  </button>
                </div>
              )}

              <p className="text-[11px] font-medium text-muted-foreground">
                Diperbarui:{' '}
                {new Date(wallet.updated_at).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
