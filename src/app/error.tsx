'use client';

import { useEffect } from 'react';
import { PixelSnowflakeIcon, PixelWrenchIcon } from '@/components/ui/pixel-icons';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('[App Error]', error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-card pixel-box rounded-xl p-6 text-center space-y-4">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-[#FEF3C7] border-2 border-[#F59E0B] text-[#F59E0B]">
          <PixelSnowflakeIcon className="w-8 h-8" />
        </div>
        <h2 className="text-lg font-extrabold text-foreground">
          Terjadi Kendala Koneksi Server
        </h2>
        <p className="text-xs font-medium text-muted-foreground leading-relaxed">
          {error.message || 'Gagal memuat data. Pastikan Environment Variables Supabase sudah diisi di Vercel.'}
        </p>
        <button
          onClick={() => reset()}
          className="pixel-btn inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0EA5E9] text-white text-xs font-extrabold cursor-pointer"
        >
          <PixelWrenchIcon className="w-4 h-4" />
          Coba Lagi
        </button>
      </div>
    </div>
  );
}
