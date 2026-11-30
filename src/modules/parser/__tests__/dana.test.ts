import { describe, it, expect } from 'vitest';
import { parseDANA } from '../dana';
import { RawNotification } from '../types';

function makeNotif(title: string, body: string): RawNotification {
  return { app_name: 'DANA', title, body };
}

describe('parseDANA', () => {
  it('should parse menerima uang', () => {
    const notif = makeNotif('DANA', 'Kamu menerima Rp50.000 dari JOHN DOE');
    const result = parseDANA(notif);
    expect(result).not.toBeNull();
    expect(result!.wallet_name).toBe('DANA');
    expect(result!.amount).toBe(50000);
    expect(result!.type).toBe('INCOME');
    expect(result!.description).toContain('Menerima dari');
  });

  it('should parse menerima uang with spaced Rupiah amount', () => {
    const notif = makeNotif('DANA', 'Kamu menerima Rp 50.000,00 dari JOHN DOE');
    const result = parseDANA(notif);
    expect(result).not.toBeNull();
    expect(result!.amount).toBe(50000);
    expect(result!.type).toBe('INCOME');
  });

  it('should parse top up', () => {
    const notif = makeNotif('DANA', 'Top Up DANA Rp200.000 Berhasil');
    const result = parseDANA(notif);
    expect(result).not.toBeNull();
    expect(result!.amount).toBe(200000);
    expect(result!.type).toBe('INCOME');
    expect(result!.description).toBe('Top Up DANA');
  });

  it('should parse transfer keluar', () => {
    const notif = makeNotif('DANA', 'Transfer Rp100.000 ke 081234567890 berhasil');
    const result = parseDANA(notif);
    expect(result).not.toBeNull();
    expect(result!.amount).toBe(100000);
    expect(result!.type).toBe('EXPENSE');
    expect(result!.description).toContain('Transfer ke');
  });

  it('should parse pembayaran ke merchant', () => {
    const notif = makeNotif('DANA', 'Pembayaran Rp25.000 ke WARUNG MAKAN berhasil');
    const result = parseDANA(notif);
    expect(result).not.toBeNull();
    expect(result!.amount).toBe(25000);
    expect(result!.type).toBe('EXPENSE');
    expect(result!.description).toContain('Pembayaran ke');
  });

  it('should parse generic successful transaction (expense)', () => {
    const notif = makeNotif('DANA', 'Transaksi Rp15.000 berhasil dilakukan');
    const result = parseDANA(notif);
    expect(result).not.toBeNull();
    expect(result!.amount).toBe(15000);
    expect(result!.type).toBe('EXPENSE');
  });

  it('should return null for unrecognized format', () => {
    const notif = makeNotif('DANA', 'Selamat bergabung di DANA!');
    const result = parseDANA(notif);
    expect(result).toBeNull();
  });

  it('should handle amounts without decimals', () => {
    const notif = makeNotif('DANA', 'Kamu menerima Rp1.000.000 dari COMPANY');
    const result = parseDANA(notif);
    expect(result).not.toBeNull();
    expect(result!.amount).toBe(1000000);
  });
});
