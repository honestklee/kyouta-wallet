import { describe, it, expect } from 'vitest';
import { parseLivinMandiri } from '../livin-mandiri';
import { RawNotification } from '../types';

function makeNotif(title: string, body: string): RawNotification {
  return { app_name: 'Livin by Mandiri', title, body };
}

describe('parseLivinMandiri', () => {
  it('should parse transfer keluar', () => {
    const notif = makeNotif(
      'Livin by Mandiri',
      'Transaksi BERHASIL. Transfer Ke 1234567890 Rp100.000,00 dari rek 0987654321'
    );
    const result = parseLivinMandiri(notif);
    expect(result).not.toBeNull();
    expect(result!.wallet_name).toBe('Livin Mandiri');
    expect(result!.amount).toBe(100000);
    expect(result!.type).toBe('EXPENSE');
    expect(result!.description).toContain('Transfer ke');
  });

  it('should parse transfer masuk', () => {
    const notif = makeNotif(
      'Livin by Mandiri',
      'Transaksi BERHASIL. Terima Transfer Rp500.000,00 dari 1234567890'
    );
    const result = parseLivinMandiri(notif);
    expect(result).not.toBeNull();
    expect(result!.amount).toBe(500000);
    expect(result!.type).toBe('INCOME');
    expect(result!.description).toContain('Terima transfer dari');
  });

  it('should parse pembayaran', () => {
    const notif = makeNotif(
      'Livin by Mandiri',
      'Transaksi BERHASIL. Pembayaran PLN Rp250.000,00'
    );
    const result = parseLivinMandiri(notif);
    expect(result).not.toBeNull();
    expect(result!.amount).toBe(250000);
    expect(result!.type).toBe('EXPENSE');
    expect(result!.description).toContain('Pembayaran PLN');
    expect(result!.category_name).toBe('Tagihan & Utilitas');
  });

  it('should parse pembelian', () => {
    const notif = makeNotif(
      'Livin by Mandiri',
      'Transaksi BERHASIL. Pembelian Pulsa Rp50.000,00'
    );
    const result = parseLivinMandiri(notif);
    expect(result).not.toBeNull();
    expect(result!.amount).toBe(50000);
    expect(result!.type).toBe('EXPENSE');
    expect(result!.description).toContain('Pembelian Pulsa');
    expect(result!.category_name).toBe('Belanja');
  });

  it('should parse top-up e-wallet', () => {
    const notif = makeNotif(
      'Livin by Mandiri',
      'Transaksi BERHASIL. Top Up DANA Rp200.000,00'
    );
    const result = parseLivinMandiri(notif);
    expect(result).not.toBeNull();
    expect(result!.amount).toBe(200000);
    expect(result!.type).toBe('EXPENSE');
    expect(result!.description).toContain('Top Up DANA');
  });

  it('should parse large amounts (millions)', () => {
    const notif = makeNotif(
      'Livin by Mandiri',
      'Transaksi BERHASIL. Transfer Ke JOHN DOE Rp1.500.000,00 dari rek 123'
    );
    const result = parseLivinMandiri(notif);
    expect(result).not.toBeNull();
    expect(result!.amount).toBe(1500000);
  });

  it.each(['Rp 50.000', 'Rp50.000', 'Rp50.000,00'])(
    'should parse Rupiah amount format "%s"',
    (formattedAmount) => {
      const notif = makeNotif('Livin by Mandiri', `Transaksi BERHASIL. Pembayaran PLN ${formattedAmount}`);
      const result = parseLivinMandiri(notif);
      expect(result).not.toBeNull();
      expect(result!.amount).toBe(50000);
    }
  );

  it('should return null for unrecognized format', () => {
    const notif = makeNotif('Livin by Mandiri', 'Selamat datang di Livin by Mandiri!');
    const result = parseLivinMandiri(notif);
    expect(result).toBeNull();
  });

  it('should return null when no amount found', () => {
    const notif = makeNotif('Livin by Mandiri', 'Transaksi BERHASIL. OTP Anda 123456');
    const result = parseLivinMandiri(notif);
    expect(result).toBeNull();
  });
});
