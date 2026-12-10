# TIX ID — Interactive Mobile Prototype + Fitur Baru Cancel-to-Credit

Prototype aplikasi mobile TIX ID (viewport `390×844` di desktop, responsif penuh di ponsel) yang mengintegrasikan fitur baru **Cancel-to-Credit** & **TIX ID Credit** (Project Product Development — Group 6).

## Cara Menjalankan

Karena prototype ini dibangun sebagai **Zero-Build Modular ES Modules + CSS Design Tokens** (tanpa perlu `npm install` maupun koneksi internet/CDN), cukup jalankan server lokal Python bawaan macOS:

```bash
cd tix-id-prototype
python3 serve.py
```
*(Alternatif: `python3 -m http.server 8080`)*

Lalu buka browser dan akses:
- **http://localhost:8080**

> **Alasan Pemilihan Stack:** Perangkat ini belum terpasang Node.js/npm. Arsitektur ES Modules murni + CSS Design Tokens menjaga kode tetap modular (`data/`, `store/`, `components/`, `screens/`), 100% *offline-ready* saat presentasi kelas, dan memiliki performa instan tanpa dependensi eksternal.

## Alur Utama yang Dapat Diuji

1. **Alur TIX ID Asli (End-to-End):**
   - `Splash` → `Beranda (Guest)` → `Masuk / Daftar TIX ID` → `Buat Password` → `Selamat Datang` → `Beranda (Logged-In)`
   - `Tab Bioskop` (favorit bioskop & jadwal per bioskop), `Pencarian`, `Detail Film (Tentang Film & Jadwal)` → `Pilih Kursi` → `Ringkasan Order` → `Pembayaran QRIS` (termasuk state `Menunggu Pembayaran`) → `Tiket Aktif (E-Ticket QR)` → `Daftar Transaksi`
2. **Alur Fitur Baru — Cancel-to-Credit:**
   - **Happy Path (Layak Batal):** Buka tiket `AVENGERS: DOOMSDAY (JATOS XXI, A7)` → `Batalkan Tiket` → `Cek Kelayakan` (5 syarat terpenuhi) → `Ringkasan Pengembalian` (`Rp29.000 − Rp4.000 − Rp2.500 = Rp22.500`) → Bottom Sheet `Konfirmasi Pembatalan` (+ checkbox persetujuan) → `Sedang Diproses` (4 langkah) → `Pembatalan Berhasil` → `TIX ID Credit` (+ notifikasi *"Kredit diterima 🎉"*).
   - **Closed-Loop Checkout & Pelepasan Kursi:** Cek kembali kursi `A7` di `JATOS XXI 17 Des 21:15` (otomatis kembali *Tersedia*), lalu pesan tiket baru menggunakan **`TIX ID Credit`** pada `Ringkasan Order`.
   - **State Tidak Layak:** Uji tiket `LAUT BERCERITA` (`< 3 jam sebelum tayang`) dan `3726 MDPL` (`Tiket Promo`).
   - **Exception Handling (API Bioskop Timeout):** Aktifkan toggle *Simulasi API Bioskop Timeout* di panel kontrol samping frame desktop sebelum mengonfirmasi pembatalan untuk menguji layar **`Pembatalan Gagal`** (QR & tiket tetap aktif, `Coba Lagi`).
