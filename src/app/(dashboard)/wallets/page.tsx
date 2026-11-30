import { Suspense } from 'react';
import { connection } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/server';
import WalletsClient from './wallets-client';

const CORE_APPS = [
  { name: 'Livin Mandiri', type: 'bank', color: '#0284c7' },
  { name: 'GoPay', type: 'e-wallet', color: '#10b981' },
  { name: 'DANA', type: 'e-wallet', color: '#0ea5e9' },
  { name: 'Tunai', type: 'cash', color: '#f59e0b' },
];

async function WalletsContent() {
  await connection();
  const { data: rawWallets } = await supabaseAdmin
    .from('wallets')
    .select('*')
    .order('name');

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
