# 🎯 Antrian Digital — SaaS Template

Sistem antrian digital untuk UMKM. Customer scan QR → ambil nomor → tampil di display → admin panggil.

## 🚀 Cara Setup untuk Client Baru

### 1. Buat project Supabase
- Bukak https://supabase.com
- Buat project baru
- Buka SQL Editor, paste & jalankan isi `setup.sql`

### 2. Ambil credential Supabase
- Project Settings → API → URL + anon key
- Copy ke `config.js`

### 3. Sesuaikan config.js
```js
const CONFIG = {
  nama: "Nama Usaha Client",
  logo: "🍜",  // emoji atau URL gambar
  warna_primary: "#8B5CF6",
  tenant_id: "nama-usaha-client",
  // ... ganti sesuai client
}
```

### 4. Deploy
Upload semua file ke hosting statis (GitHub Pages, Netlify, Vercel).  
QR code → arahin ke `https://domain-anda/?tenant=nama-client`

### 5. Share ke client
- **QR Customer** → tempel di meja/counter → scan → ambil nomor
- **Display** → `display.html` — buka di TV/monitor
- **Admin** → `admin.html` — buka di HP/staff

## 📁 Struktur File
```
├── index.html      → Customer: scan QR, ambil nomor
├── display.html    → TV Display: tampilkan antrian real-time
├── admin.html      → Admin panel: panggil, selesai, batalkan
├── config.js       → SATU file untuk rebrand (ganti logo, warna, nama)
├── supabase.js     → Koneksi Supabase (jangan diubah)
└── setup.sql       → SQL untuk bikin tabel di Supabase
```

## 💰 Harga Jual (Saran)
| Paket | Harga | Fitur |
|-------|-------|-------|
| Basic | 50rb/bln | 1 tempat, antrian dasar |
| Pro | 100rb/bln | + custom logo, laporan |
| Premium | 200rb/bln | + multi cabang, WA notif |

## 🛠️ Tech Stack
- Static HTML/CSS/JS — bisa dihosting gratis (GitHub Pages)
- Supabase — database + realtime
- QR code — pakai emoji atau API qrserver.com
