# KyoutaWallet

**Aplikasi catatan keuangan pribadi** dengan tampilan pixel-style yang dirancang untuk memantau **Livin' by Mandiri, DANA, GoPay, dan uang tunai** dalam satu dashboard.

KyoutaWallet dapat mencatat transaksi secara manual maupun menerima notifikasi transaksi dari aplikasi Android melalui webhook. Setiap transaksi yang valid diperbarui bersama saldo dompetnya secara atomik menggunakan Supabase RPC.

> **Status project:** aktif dikembangkan untuk penggunaan pribadi/single-user.

---

## Isi

- [Fitur Utama](#fitur-utama)
- [Cara Kerja](#cara-kerja)
- [Prasyarat](#prasyarat)
- [Instalasi dan Setup](#instalasi-dan-setup)
- [Konfigurasi Supabase](#konfigurasi-supabase)
- [Menjalankan Aplikasi](#menjalankan-aplikasi)
- [Menggunakan Aplikasi](#menggunakan-aplikasi)
- [Konfigurasi Auto-Sync Notifikasi](#konfigurasi-auto-sync-notifikasi)
- [Command Project](#command-project)
- [Struktur Project](#struktur-project)
- [Keamanan](#keamanan)
- [Troubleshooting](#troubleshooting)

---

## Fitur Utama

- **Dashboard keuangan:** total saldo, pemasukan, pengeluaran, arus kas bulanan, dan pengeluaran berdasarkan kategori.
- **Multi-dompet:** Livin' Mandiri, DANA, GoPay, Tunai, serta dompet tambahan bila diperlukan.
- **Input transaksi manual:** pencatatan pemasukan, pengeluaran, dan transfer antar-dompet.
- **Filter dan pencarian:** cari berdasarkan deskripsi, kategori, aplikasi, atau tipe transaksi.
- **Penyesuaian saldo:** set saldo awal atau rekonsiliasi saldo aktual dan rekam selisihnya sebagai transaksi penyesuaian.
- **Auto-sync webhook:** terima notifikasi Livin' Mandiri, DANA, dan GoPay lalu ubah saldo otomatis.
- **Riwayat transaksi:** tampilkan sumber transaksi sebagai otomatis, manual, atau penyesuaian.
- **Responsif:** navigasi desktop dan mobile, termasuk mobile bottom navigation.
- **Autentikasi:** daftar dan masuk menggunakan Supabase Auth.

---

## Cara Kerja

1. Pengguna membuat akun atau masuk melalui halaman login.
2. Pengguna mengatur saldo awal untuk masing-masing dompet.
3. Pengguna dapat mencatat transaksi manual pada halaman **Transaksi**.
4. Untuk pencatatan otomatis, aplikasi Android atau layanan pengirim notifikasi mengirim payload ke endpoint `/api/webhook/notification`.
5. Server memvalidasi secret, mengenali aplikasi, mengekstrak nominal dan arah transaksi, lalu memanggil RPC Supabase `record_transaction`.
6. Database mencatat transaksi sekaligus memperbarui saldo dompet dalam satu operasi PostgreSQL.

Format yang saat ini dikenali:

| Aplikasi | `app_name` yang dikenali | Contoh transaksi |
|---|---|---|
| Livin' by Mandiri | `Livin`, `Mandiri`, atau nama paket yang mengandung Livin/Mandiri | Transfer keluar/masuk, pembayaran, pembelian, dan top-up |
| DANA | Nama yang mengandung `DANA` | Menerima uang, top-up, transfer, dan pembayaran |
| GoPay/Gojek | Nama yang mengandung `GoPay` atau `Gojek` | Top-up, menerima uang, pembayaran merchant, GoRide/GoFood, dan transfer |

---

## Prasyarat

- Node.js **20.19+** atau **22.12+**
- npm
- Project Supabase aktif
- Untuk auto-sync: perangkat Android yang dapat meneruskan isi notifikasi ke URL webhook

---

## Instalasi dan Setup

### 1. Install dependency

```powershell
npm install
```

### 2. Buat file environment

Salin `.env.example` menjadi `.env.local`:

```powershell
Copy-Item .env.example .env.local
```

Isi nilai-nilai berikut:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
WEBHOOK_SECRET=buat-secret-panjang-dan-acak
```

**Jangan pernah menaruh `SUPABASE_SERVICE_ROLE_KEY` pada kode browser atau variabel dengan prefix `NEXT_PUBLIC_`.**

---

## Konfigurasi Supabase

### 1. Buat project Supabase

Buat project baru melalui dashboard Supabase, lalu ambil:

- Project URL
- `anon` public key
- `service_role` key

### 2. Jalankan migration

Buka **Supabase Dashboard → SQL Editor**, lalu jalankan seluruh isi file:

[supabase/migrations/001_init.sql](./supabase/migrations/001_init.sql)

Migration membuat:

- Tabel `wallets`
- Tabel `categories`
- Tabel `transactions`
- Row Level Security (RLS)
- RPC `record_transaction`
- RPC `adjust_balance`
- Kategori bawaan
- Dompet awal Livin' Mandiri, DANA, GoPay, dan Tunai

### 3. Aktifkan autentikasi email

Buka **Authentication → Providers → Email**, lalu aktifkan Email/Password.

Untuk deployment produksi, pastikan **Site URL** dan **Redirect URLs** Supabase sudah mengarah ke domain aplikasi.

---

## Menjalankan Aplikasi

### Development

```powershell
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

### Production build

```powershell
npm run build
npm run start
```

### Verifikasi

```powershell
npm test
npm run lint
npm run build
```

---

## Menggunakan Aplikasi

### 1. Buat akun

1. Buka `/login`.
2. Pilih **Daftar Baru**.
3. Masukkan email dan password minimal 6 karakter.
4. Setelah autentikasi berhasil, pengguna diarahkan ke dashboard.

### 2. Set saldo awal

1. Buka menu **Saldo Apps**.
2. Tekan **Set Saldo Awal** pada Livin', DANA, GoPay, atau Tunai.
3. Masukkan saldo aktual yang terlihat di aplikasi asli.
4. Tekan **Simpan Saldo**.

Saldo awal dicatat sebagai transaksi sumber `adjustment`, sehingga tetap ada jejak perubahan.

### 3. Catat transaksi manual

1. Tekan **Catat Transaksi** atau buka menu **Transaksi**.
2. Pilih:
   - **Pemasukan**
   - **Pengeluaran**
   - **Transfer**
3. Pilih dompet sumber.
4. Untuk transfer, pilih dompet tujuan.
5. Masukkan nominal, kategori, deskripsi, dan tanggal.
6. Tekan **Simpan Transaksi**.

Saldo akan berubah otomatis:

- Pemasukan menambah dompet sumber.
- Pengeluaran mengurangi dompet sumber.
- Transfer mengurangi dompet sumber dan menambah dompet tujuan.

### 4. Melihat riwayat dan analitik

- Dashboard menampilkan 10 transaksi terakhir, arus kas bulan ini, total saldo, dan pengeluaran teratas.
- Halaman **Transaksi** mendukung pencarian serta filter tipe dan dompet.

---

## Konfigurasi Auto-Sync Notifikasi

Project ini **menyediakan endpoint webhook**, tetapi tidak menyertakan aplikasi Android untuk membaca notifikasi sistem. Gunakan aplikasi/layanan pihak ketiga yang dapat:

- Membaca notifikasi Livin' by Mandiri, DANA, atau Gojek/GoPay.
- Mengirim `app_name`, `title`, dan `body` notifikasi.
- Mengirim request ke URL aplikasi yang sudah deploy atau server lokal yang dapat dijangkau.

### Endpoint

```text
POST /api/webhook/notification
Content-Type: application/json
```

### Payload

```json
{
  "app_name": "Livin by Mandiri",
  "title": "Livin by Mandiri",
  "body": "Transaksi BERHASIL. Pembayaran PLN Rp250.000,00",
  "secret_key": "secret-yang-sama-dengan-WEBHOOK_SECRET"
}
```

Contoh menggunakan curl:

```powershell
curl.exe -X POST "https://domain-anda.com/api/webhook/notification" `
  -H "Content-Type: application/json" `
  -d '{\"app_name\":\"Livin by Mandiri\",\"title\":\"Livin by Mandiri\",\"body\":\"Transaksi BERHASIL. Pembayaran PLN Rp250.000,00\",\"secret_key\":\"webhook-secret-anda\"}'
```

### Respons sukses

```json
{
  "success": true,
  "data": {
    "transaction_id": "uuid",
    "wallet": "Livin Mandiri",
    "amount": 250000,
    "type": "EXPENSE",
    "description": "Pembayaran PLN",
    "new_balance": 750000
  }
}
```

Status response yang mungkin:

| Status | Arti |
|---|---|
| `400` | JSON atau field wajib tidak valid |
| `401` | `secret_key` salah |
| `422` | Format notifikasi tidak dikenali |
| `500` | Database atau proses server mengalami kegagalan |

Disarankan melakukan whitelist package aplikasi pada pengirim notifikasi agar notifikasi non-transaksi tidak diteruskan.

---

## Command Project

| Command | Fungsi |
|---|---|
| `npm run dev` | Menjalankan Next.js development server |
| `npm run build` | Membuat production build |
| `npm run start` | Menjalankan production build |
| `npm run lint` | Menjalankan ESLint |
| `npm test` | Menjalankan seluruh Vitest sekali |
| `npm run test:watch` | Menjalankan Vitest dalam mode watch |

---

## Struktur Project

```text
src/
├── app/
│   ├── (dashboard)/       # Dashboard, saldo, dan riwayat transaksi
│   ├── api/               # Endpoint kategori dan webhook
│   ├── auth/callback/     # Callback autentikasi
│   ├── login/             # Login dan registrasi
│   └── actions/           # Server actions transaksi dan dompet
├── components/
│   ├── dashboard/         # Komponen kartu, grafik, dan tabel
│   ├── layout/            # Sidebar dan navigasi
│   └── ui/                # Ikon dan elemen UI pixel
├── lib/
│   ├── supabase/          # Klien browser, server, dan middleware
│   └── utils.ts           # Formatter Rupiah/tanggal
└── modules/
    ├── analytics/         # Aggregate pemasukan/pengeluaran
    ├── parser/            # Parser Livin, DANA, dan GoPay
    ├── transactions/      # Operasi transaksi
    └── wallets/           # Operasi dompet dan penyesuaian saldo

supabase/
└── migrations/
    └── 001_init.sql       # Schema, RLS, RPC, dan seed data
```

---

## Keamanan

- Gunakan `SUPABASE_SERVICE_ROLE_KEY` hanya pada server.
- Set `WEBHOOK_SECRET` dengan nilai acak yang kuat dan jangan dibagikan.
- Selalu deploy webhook melalui HTTPS.
- Migration menyediakan RLS untuk pengguna yang terautentikasi, tetapi schema saat ini dirancang sebagai **ledger single-user**: semua pengguna terautentikasi dapat mengakses data yang sama.
- Untuk penggunaan publik dengan banyak pengguna, tambahkan pemilik/user ID pada setiap tabel, kebijakan RLS berbasis `auth.uid()`, dan pengecekan sesi pada server routes.
- Tambahkan route protection/middleware jika dashboard tidak boleh diakses oleh pengguna tanpa login.
- Batasi log dan jangan menyimpan isi notifikasi sensitif bila tidak diperlukan.

---

## Troubleshooting

### `Missing NEXT_PUBLIC_SUPABASE_URL`

Pastikan `.env.local` sudah berisi URL dan anon key, lalu restart server development.

### `Missing SUPABASE_SERVICE_ROLE_KEY`

Pastikan service role key ditambahkan ke `.env.local`. Key ini hanya digunakan oleh proses server.

### Wallet tidak ditemukan saat webhook

Pastikan nama wallet persis salah satu:

- `Livin Mandiri`
- `DANA`
- `GoPay`
- `Tunai`

Nama juga dicocokkan case-insensitive, tetapi ejaannya harus menyerupai nama di database.

### Notifikasi tidak dicatat

Periksa:

- `app_name` mengandung `Livin`, `Mandiri`, `DANA`, `GoPay`, atau `Gojek`.
- Isi notifikasi mengandung nominal format Rupiah seperti `Rp50.000`.
- Format isi notifikasi cocok dengan parser yang tersedia.
- `secret_key` sama persis dengan `WEBHOOK_SECRET`.
- Endpoint dapat dijangkau dari perangkat pengirim notifikasi.

### Saldo tidak sesuai

Gunakan menu **Saldo Apps** untuk memasukkan saldo aktual. Selisih akan dicatat sebagai transaksi `adjustment`.
# kyouta-wallet
