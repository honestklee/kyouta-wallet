import { Suspense } from 'react';
import { connection } from 'next/server';
import { isSupabaseAdminConfigured, supabaseAdmin } from '@/lib/supabase/server';
import WalletsClient from './wallets-client';

const CORE_APPS = [
  { name: 'Livin Mandiri', type: 'bank', color: '#0284c7' },
  { name: 'GoPay', type: 'e-wallet', color: '#10b981' },
  { name: 'DANA', type: 'e-wallet', color: '#0ea5e9' },
  { name: 'Tunai', type: 'cash', color: '#f59e0b' },
];

async function WalletsContent() {
  await connection();

  const fallbackWallets = CORE_APPS.map((core) => ({
    id: `virtual-${core.name.toLowerCase().replace(/\s+/g, '-')}`,
    name: core.name,
    type: core.type,
    balance: 0,
    color: core.color,
    updated_at: new Date().toISOString(),
  }));

  if (!isSupabaseAdminConfigured()) {
    return (
      <div className="space-y-4">
        <div className="p-4 rounded-xl bg-[#FEF3C7] border-2 border-[#F59E0B] text-[#78350F] text-xs sm:text-sm font-bold">
          ⚠ Environment Variables Supabase belum diisi di Vercel. Isi dulu agar penyimpanan saldo berfungsi.
        </div>
        <WalletsClient initialWallets={fallbackWallets} />
      </div>
    );
  }

  try {
    const { data: rawWallets, error } = await supabaseAdmin
      .from('wallets')
      .select('*')
      .order('name');

    if (error) throw error;

    const dbWallets = rawWallets ?? [];
    const mergedWallets = CORE_APPS.map((core) => {
      const found = dbWallets.find(
        (w: { name: string }) => w.name.toLowerCase() === core.name.toLowerCase()
      );
      return (
        found ?? {
          id: `virtual-${core.name.toLowerCase().replace(/\s+/g, '-')}`,
          name: core.name,
          type: core.type,
          balance: 0,
          color: core.color,
          updated_at: new Date().toISOString(),
        }
      );
    });

    for (const w of dbWallets) {
      if (!CORE_APPS.some((c) => c.name.toLowerCase() === w.name.toLowerCase())) {
        mergedWallets.push(w);
      }
    }

    return <WalletsClient initialWallets={mergedWallets} />;
  } catch (err) {
    return (
      <div className="space-y-4">
        <div className="p-4 rounded-xl bg-[#FEF3C7] border-2 border-[#F59E0B] text-[#78350F] text-xs sm:text-sm font-bold">
          ⚠ Gagal terhubung ke Supabase: {err instanceof Error ? err.message : 'Periksa migrasi SQL'}
        </div>
        <WalletsClient initialWallets={fallbackWallets} />
      </div>
    );
  }
}

export default function WalletsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-foreground">
          Saldo Aplikasi &amp; Dompet
        </h1>
        <p className="text-sm font-medium text-muted-foreground">
          Atur saldo awal Livin&apos;, GoPay, DANA &amp; Tunai — lalu biarkan notifikasi memperbarui otomatis
        </p>
      </div>
      <Suspense fallback={<div className="text-sm font-bold text-[#0284C7]">Memuat data dompet... ❄</div>}>
        <WalletsContent />
      </Suspense>
    </div>
  );
}
