/* =========================================================
   🎯 ANTRIAN DIGITAL — Config
   =========================================================
   Ganti isi file ini doang buat rebrand ke client lain!
   ========================================================= */

const CONFIG = {
  // === NAMA USAHA ===
  nama: "Dimsum Denaya",
  alamat: "Jl. Kebon Kembang No. 123, Jakarta",
  tagline: "Antri Lebih Mudah, Makan Lebih Nyaman",

  // === TAMPILAN ===
  logo: "🥟",                   // Emoji atau URL gambar
  warna_primary: "#8B5CF6",     // Warna utama (ungu)
  warna_secondary: "#1E1B4B",   // Warna latar gelap

  // === SUPABASE ===
  supabase_url: "https://xxx.supabase.co",      // GANTI: URL project Supabase
  supabase_key: "eyJxxx...",                     // GANTI: anon key Supabase
  tenant_id: "dimsum-denaya",                    // ID client (untuk multi-tenant)

  // === PENGATURAN ANTRIAN ===
  prefix_antrian: "",  // Misal "A" → A001, kalo kosong → 001
  reset_harian: true,  // Reset nomor tiap hari?
  max_per_hari: 999,   // Maks nomor per hari

  // === QR CODE (otomatis) ===
  get qr_url() {
    return window.location.origin + "/?tenant=" + this.tenant_id;
  }
};
