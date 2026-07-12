-- =========================================================
-- 🎯 ANTRIAN DIGITAL — Setup Database Supabase
-- =========================================================
-- Jalankan SQL ini di Supabase SQL Editor (satu kali)
-- =========================================================

-- 1. TABEL ANTRIAN
CREATE TABLE IF NOT EXISTS antrian (
  id BIGSERIAL PRIMARY KEY,
  tenant_id TEXT NOT NULL DEFAULT 'default',
  nomor INTEGER NOT NULL,
  prefix TEXT DEFAULT '',
  nama_pelanggan TEXT DEFAULT '',
  status TEXT DEFAULT 'waiting' CHECK (status IN ('waiting','called','served','cancelled')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  called_at TIMESTAMPTZ,
  served_at TIMESTAMPTZ,
  counter TEXT DEFAULT ''
);

-- Index biar cepet
CREATE INDEX IF NOT EXISTS idx_antrian_tenant ON antrian(tenant_id);
CREATE INDEX IF NOT EXISTS idx_antrian_status ON antrian(status);
CREATE INDEX IF NOT EXISTS idx_antrian_tanggal ON antrian(created_at);

-- 2. ROW LEVEL SECURITY (opsional, untuk keamanan)
ALTER TABLE antrian ENABLE ROW LEVEL SECURITY;

-- Izinkan semua operasi untuk anon (kalo public)
CREATE POLICY "public_all" ON antrian FOR ALL USING (true);

-- Atau kalo mau lebih ketat:
-- CREATE POLICY "public_insert" ON antrian FOR INSERT WITH CHECK (true);
-- CREATE POLICY "public_select" ON antrian FOR SELECT USING (true);
-- CREATE POLICY "admin_update" ON antrian FOR UPDATE USING (auth.role() = 'authenticated');

-- 3. FUNGSI: Reset antrian harian (opsional — jalanin via cron)
CREATE OR REPLACE FUNCTION reset_antrian_harian()
RETURNS void AS $$
BEGIN
  -- Hapus antrian kemarin yang status waiting/called
  DELETE FROM antrian
  WHERE status IN ('waiting','called')
  AND created_at < CURRENT_DATE;
END;
$$ LANGUAGE plpgsql;
