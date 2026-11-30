'use client';

import { useEffect, useMemo, useState } from 'react';
import { createTransaction } from '@/app/actions/transaction-actions';
import TransactionTable from '@/components/dashboard/transaction-table';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import {
  PixelPlusIcon,
  PixelCloseIcon,
  PixelArrowDownIcon,
  PixelArrowUpIcon,
  PixelSwapIcon,
  PixelSearchIcon,
  PixelCheckIcon,
} from '@/components/ui/pixel-icons';

interface TransactionsClientProps {
  initialTransactions: Array<{
    id: string;
    amount: number;
    type: 'INCOME' | 'EXPENSE' | 'TRANSFER';
    description?: string;
    source: 'manual' | 'auto' | 'adjustment';
    transaction_date: string;
    wallets?: { name: string; color?: string };
    categories?: { name: string; icon?: string };
  }>;
  wallets: Array<{ id: string; name: string }>;
  categories: Array<{ id: string; name: string; type: string }>;
}

const PRESET_AMOUNTS = [10000, 25000, 50000, 100000, 500000];

export default function TransactionsClient({
  initialTransactions,
  wallets,
  categories,
}: TransactionsClientProps) {
  const router = useRouter();
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'ALL' | 'INCOME' | 'EXPENSE' | 'TRANSFER'>('ALL');
  const [filterWallet, setFilterWallet] = useState<string>('ALL');

  const [txType, setTxType] = useState<'INCOME' | 'EXPENSE' | 'TRANSFER'>('EXPENSE');
  const [walletName, setWalletName] = useState(wallets[0]?.name ?? 'Livin Mandiri');
  const [targetWalletName, setTargetWalletName] = useState('');
  const [amount, setAmount] = useState('');
  const [categoryName, setCategoryName] = useState('');
  const [description, setDescription] = useState('');
  const [txDate, setTxDate] = useState(() => {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    return now.toISOString().slice(0, 16);
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('new') === '1') {
        setShowForm(true);
      }
    }
  }, []);

  const filteredCategories = categories.filter((c) => c.type === txType);

  const filteredTransactions = useMemo(() => {
    return initialTransactions.filter((tx) => {
      if (filterType !== 'ALL' && tx.type !== filterType) return false;
      if (filterWallet !== 'ALL' && tx.wallets?.name !== filterWallet) return false;
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const desc = (tx.description ?? '').toLowerCase();
        const cat = (tx.categories?.name ?? '').toLowerCase();
        const wal = (tx.wallets?.name ?? '').toLowerCase();
        if (!desc.includes(q) && !cat.includes(q) && !wal.includes(q)) return false;
      }
      return true;
    });
  }, [initialTransactions, filterType, filterWallet, searchQuery]);

  function addPresetAmount(preset: number) {
    const current = parseInt(amount || '0', 10);
    setAmount(String((isNaN(current) ? 0 : current) + preset));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const result = await createTransaction({
        wallet_name: walletName,
        target_wallet_name: txType === 'TRANSFER' ? targetWalletName : undefined,
        category_name: categoryName || undefined,
        amount: parseInt(amount, 10),
        type: txType,
        description: description || undefined,
        source: 'manual',
        transaction_date: new Date(txDate).toISOString(),
      });

      if (result?.success) {
        setMessage({ type: 'success', text: 'Transaksi berhasil dicatat & saldo diperbarui!' });
        setShowForm(false);
        setAmount('');
        setDescription('');
        router.refresh();
      } else {
        setMessage({ type: 'error', text: result?.error ?? 'Gagal mencatat transaksi' });
      }
    } catch {
      setMessage({ type: 'error', text: 'Terjadi kesalahan saat menyimpan transaksi' });
    } finally {
      setLoading(false);
    }
  }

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

      {/* Action + Filter Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <button
          onClick={() => setShowForm(!showForm)}
          className={cn(
            'pixel-btn inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-extrabold cursor-pointer shrink-0',
            showForm ? 'bg-rose-50 text-[#F43F5E]' : 'bg-[#0EA5E9] text-white'
          )}
        >
          {showForm ? <PixelCloseIcon className="w-4 h-4" /> : <PixelPlusIcon className="w-4 h-4" />}
          {showForm ? 'Tutup Form' : 'Tambah Transaksi Manual'}
        </button>

        {/* Search & Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[180px] sm:w-56">
            <PixelSearchIcon className="w-4 h-4 text-[#0EA5E9] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari transaksi..."
              className="w-full pl-9 pr-3 py-2 rounded-lg border-2 border-[#7DD3FC] bg-card text-sm font-medium text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-[#0284C7]"
            />
          </div>

          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value as typeof filterType)}
            className="px-3 py-2 rounded-lg border-2 border-[#7DD3FC] bg-card text-sm font-bold text-foreground focus:outline-none focus:border-[#0284C7]"
          >
            <option value="ALL">Semua Tipe</option>
            <option value="INCOME">Pemasukan (+)</option>
            <option value="EXPENSE">Pengeluaran (-)</option>
            <option value="TRANSFER">Transfer</option>
          </select>

          <select
            value={filterWallet}
            onChange={(e) => setFilterWallet(e.target.value)}
            className="px-3 py-2 rounded-lg border-2 border-[#7DD3FC] bg-card text-sm font-bold text-foreground focus:outline-none focus:border-[#0284C7]"
          >
            <option value="ALL">Semua Aplikasi</option>
            {wallets.map((w) => (
              <option key={w.id} value={w.name}>
                {w.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Manual Input Form */}
      {showForm && (
        <div className="bg-card pixel-box rounded-xl p-6">
          <div className="mb-5">
            <h3 className="text-lg font-extrabold text-foreground">Input Transaksi Manual</h3>
            <p className="text-xs font-medium text-muted-foreground">
              Saldo aplikasi sumber akan otomatis bertambah atau berkurang
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Type selector */}
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-[#0369A1] mb-2">
                Tipe Transaksi
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  {
                    type: 'INCOME' as const,
                    label: 'Pemasukan',
                    icon: PixelArrowDownIcon,
                    activeClass: 'bg-emerald-50 border-[#10B981] text-[#047857] shadow-[2px_2px_0px_0px_#10B981]',
                  },
                  {
                    type: 'EXPENSE' as const,
                    label: 'Pengeluaran',
                    icon: PixelArrowUpIcon,
                    activeClass: 'bg-rose-50 border-[#F43F5E] text-[#F43F5E] shadow-[2px_2px_0px_0px_#F43F5E]',
                  },
                  {
                    type: 'TRANSFER' as const,
                    label: 'Transfer',
                    icon: PixelSwapIcon,
                    activeClass: 'bg-[#E0F2FE] border-[#0284C7] text-[#0284C7] shadow-[2px_2px_0px_0px_#0284C7]',
                  },
                ].map(({ type, label, icon: Icon, activeClass }) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => {
                      setTxType(type);
                      setCategoryName('');
                    }}
                    className={cn(
                      'flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-sm font-extrabold border-2 transition-all cursor-pointer',
                      txType === type
                        ? activeClass
                        : 'border-[#BAE6FD] text-muted-foreground hover:bg-[#F0F9FF]'
                    )}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="hidden xs:inline sm:inline">{label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Wallet selectors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-[#0369A1] mb-1.5">
                  Aplikasi / Dompet Sumber
                </label>
                <select
                  value={walletName}
                  onChange={(e) => setWalletName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border-2 border-[#7DD3FC] bg-[#F8FCFF] text-foreground font-bold focus:outline-none focus:border-[#0284C7]"
                  required
                >
                  {wallets.map((w) => (
                    <option key={w.id} value={w.name}>
                      {w.name}
                    </option>
                  ))}
                </select>
              </div>

              {txType === 'TRANSFER' && (
                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-[#0369A1] mb-1.5">
                    Aplikasi / Dompet Tujuan
                  </label>
                  <select
                    value={targetWalletName}
                    onChange={(e) => setTargetWalletName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border-2 border-[#7DD3FC] bg-[#F8FCFF] text-foreground font-bold focus:outline-none focus:border-[#0284C7]"
                    required
                  >
                    <option value="">Pilih dompet...</option>
                    {wallets
                      .filter((w) => w.name !== walletName)
                      .map((w) => (
                        <option key={w.id} value={w.name}>
                          {w.name}
                        </option>
                      ))}
                  </select>
                </div>
              )}
            </div>

            {/* Amount with quick presets & Category */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-[#0369A1] mb-1.5">
                  Nominal (Rp)
                </label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Contoh: 50000"
                  required
                  min="1"
                  className="w-full px-3.5 py-2.5 rounded-lg border-2 border-[#7DD3FC] bg-[#F8FCFF] text-foreground font-extrabold focus:outline-none focus:border-[#0284C7]"
                />
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {PRESET_AMOUNTS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => addPresetAmount(preset)}
                      className="px-2 py-1 rounded-md bg-[#E0F2FE] hover:bg-[#BAE6FD] border border-[#7DD3FC] text-[11px] font-extrabold text-[#0284C7] transition-colors cursor-pointer"
                    >
                      +{preset >= 1000 ? `${preset / 1000}rb` : preset}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-[#0369A1] mb-1.5">
                  Kategori
                </label>
                <select
                  value={categoryName}
                  onChange={(e) => setCategoryName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border-2 border-[#7DD3FC] bg-[#F8FCFF] text-foreground font-bold focus:outline-none focus:border-[#0284C7]"
                >
                  <option value="">Tanpa kategori</option>
                  {filteredCategories.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Description & Date */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-[#0369A1] mb-1.5">
                  Deskripsi (opsional)
                </label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Makan siang, bayar listrik, dll"
                  className="w-full px-3.5 py-2.5 rounded-lg border-2 border-[#7DD3FC] bg-[#F8FCFF] text-foreground font-medium focus:outline-none focus:border-[#0284C7]"
                />
              </div>
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-[#0369A1] mb-1.5">
                  Tanggal &amp; Waktu
                </label>
                <input
                  type="datetime-local"
                  value={txDate}
                  onChange={(e) => setTxDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border-2 border-[#7DD3FC] bg-[#F8FCFF] text-foreground font-bold focus:outline-none focus:border-[#0284C7]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="pixel-btn w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-[#10B981] text-white text-sm font-extrabold disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <PixelCheckIcon className="w-4 h-4" />
              {loading ? 'Menyimpan...' : 'Simpan Transaksi'}
            </button>
          </form>
        </div>
      )}

      {/* Transaction list */}
      <TransactionTable
        transactions={filteredTransactions}
        title="Riwayat Transaksi"
        emptyMessage={
          searchQuery || filterType !== 'ALL' || filterWallet !== 'ALL'
            ? 'Tidak ada transaksi yang cocok dengan filter'
            : 'Belum ada transaksi tercatat'
        }
      />
    </div>
  );
}
