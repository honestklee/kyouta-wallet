import { describe, it, expect } from 'vitest';
import { parseGoPay } from '../gopay';
import { RawNotification } from '../types';

function makeNotif(title: string, body: string): RawNotification {
  return { app_name: 'Gojek', title, body };
}

describe('parseGoPay', () => {
  it('should parse top up GoPay', () => {
    const notif = makeNotif('Gojek', 'Top Up GoPay Rp50.000 Berhasil');
    const result = parseGoPay(notif);
    expect(result).not.toBeNull();
    expect(result!.wallet_name).toBe('GoPay');
    expect(result!.amount).toBe(50000);
    expect(result!.type).toBe('INCOME');
    expect(result!.description).toBe('Top Up GoPay');
  });

  it('should parse menerima uang', () => {
    const notif = makeNotif('Gojek', 'Kamu menerima Rp100.000 dari USER123');
    const result = parseGoPay(notif);
    expect(result).not.toBeNull();
    expect(result!.amount).toBe(100000);
    expect(result!.type).toBe('INCOME');
    expect(result!.description).toContain('Menerima dari');
  });

  it('should parse menerima uang with spaced Rupiah amount', () => {
    const notif = makeNotif('Gojek', 'Kamu menerima Rp 50.000,00 dari USER123');
    const result = parseGoPay(notif);
    expect(result).not.toBeNull();
    expect(result!.amount).toBe(50000);
    expect(result!.type).toBe('INCOME');
  });

  it('should parse pembayaran di merchant', () => {
    const notif = makeNotif('Gojek', 'Pembayaran GoPay Rp15.000 di WARUNG MAKAN berhasil');
    const result = parseGoPay(notif);
    expect(result).not.toBeNull();
    expect(result!.amount).toBe(15000);
    expect(result!.type).toBe('EXPENSE');
    expect(result!.description).toContain('Pembayaran di');
  });

  it('should parse transfer keluar', () => {
    const notif = makeNotif('Gojek', 'Transfer GoPay Rp25.000 ke 081234567890 berhasil');
    const result = parseGoPay(notif);
    expect(result).not.toBeNull();
    expect(result!.amount).toBe(25000);
    expect(result!.type).toBe('EXPENSE');
    expect(result!.description).toContain('Transfer ke');
  });

  it('should parse GoFood payment', () => {
    const notif = makeNotif('Gojek', 'GoFood pesanan Rp45.000 berhasil dibayar');
    const result = parseGoPay(notif);
    expect(result).not.toBeNull();
    expect(result!.amount).toBe(45000);
    expect(result!.type).toBe('EXPENSE');
    expect(result!.category_name).toBe('Makanan & Minuman');
  });

  it('should parse GoRide payment', () => {
    const notif = makeNotif('Gojek', 'GoRide perjalanan Rp12.000 berhasil');
    const result = parseGoPay(notif);
    expect(result).not.toBeNull();
    expect(result!.amount).toBe(12000);
    expect(result!.type).toBe('EXPENSE');
    expect(result!.category_name).toBe('Transportasi');
  });

  it('should return null for unrecognized format', () => {
    const notif = makeNotif('Gojek', 'Promo spesial untukmu! Diskon 50%');
    const result = parseGoPay(notif);
    expect(result).toBeNull();
  });

  it('should handle large amounts', () => {
    const notif = makeNotif('Gojek', 'Top Up GoPay Rp2.500.000 Berhasil');
    const result = parseGoPay(notif);
    expect(result).not.toBeNull();
    expect(result!.amount).toBe(2500000);
  });
});
