import { describe, it, expect } from 'vitest';
import { parseNotification } from '../notification-router';

describe('parseNotification (router)', () => {
  it('should route Livin Mandiri notifications', () => {
    const result = parseNotification({
      app_name: 'Livin by Mandiri',
      title: 'Livin by Mandiri',
      body: 'Transaksi BERHASIL. Pembayaran PLN Rp100.000,00',
    });
    expect(result).not.toBeNull();
    expect(result!.wallet_name).toBe('Livin Mandiri');
  });

  it('should route DANA notifications', () => {
    const result = parseNotification({
      app_name: 'DANA Indonesia',
      title: 'DANA',
      body: 'Kamu menerima Rp50.000 dari USER',
    });
    expect(result).not.toBeNull();
    expect(result!.wallet_name).toBe('DANA');
  });

  it('should route GoPay/Gojek notifications', () => {
    const result = parseNotification({
      app_name: 'Gojek',
      title: 'GoPay',
      body: 'Top Up GoPay Rp100.000 Berhasil',
    });
    expect(result).not.toBeNull();
    expect(result!.wallet_name).toBe('GoPay');
  });

  it('should return null for unknown app_name', () => {
    const result = parseNotification({
      app_name: 'WhatsApp',
      title: 'Chat',
      body: 'You have a new message',
    });
    expect(result).toBeNull();
  });

  it('should be case-insensitive for app_name matching', () => {
    const result = parseNotification({
      app_name: 'LIVIN BY MANDIRI',
      title: '',
      body: 'Transaksi BERHASIL. Pembayaran Telkom Rp300.000,00',
    });
    expect(result).not.toBeNull();
    expect(result!.wallet_name).toBe('Livin Mandiri');
  });

  it.each([
    ['Livin', 'Livin Mandiri'],
    ['Mandiri', 'Livin Mandiri'],
    ['id.bmri.livin', 'Livin Mandiri'],
    ['DANA', 'DANA'],
    ['id.dana', 'DANA'],
    ['GoPay', 'GoPay'],
    ['Gojek', 'GoPay'],
    ['com.gojek.app', 'GoPay'],
  ])('should route app_name "%s"', (appName, walletName) => {
    const result = parseNotification({
      app_name: appName,
      title: 'Transaksi berhasil',
      body: 'Pembayaran berhasil Rp50.000',
    });

    expect(result).not.toBeNull();
    expect(result!.wallet_name).toBe(walletName);
  });

  it('should parse the reported Livin incoming-transfer notification', () => {
    const result = parseNotification({
      app_name: 'Livin by Mandiri',
      title: 'Transfer Masuk',
      body: 'Anda menerima transfer Rp 50.000 dari BUDI',
    });

    expect(result).toMatchObject({
      wallet_name: 'Livin Mandiri',
      amount: 50000,
      type: 'INCOME',
      description: 'Terima transfer dari BUDI',
    });
  });
});
