/* =========================================================
   🎯 ANTRIAN DIGITAL — Supabase Helper
   ========================================================= */

// Init Supabase
const supabase = window.supabase.createClient(
  CONFIG.supabase_url,
  CONFIG.supabase_key
);

const ANTRIAN = {
  // Ambil nomor antrian terakhir hari ini
  async getNomorTerakhir() {
    const today = new Date();
    today.setHours(0,0,0,0);

    const { data } = await supabase
      .from('antrian')
      .select('nomor')
      .eq('tenant_id', CONFIG.tenant_id)
      .gte('created_at', today.toISOString())
      .order('nomor', { ascending: false })
      .limit(1);

    return data && data.length > 0 ? data[0].nomor : 0;
  },

  // Ambil nomor antrian baru
  async ambilNomor(nama = '') {
    const terakhir = await this.getNomorTerakhir();
    const nomorBaru = Math.min(terakhir + 1, CONFIG.max_per_hari);

    if (nomorBaru > CONFIG.max_per_hari) {
      throw new Error('Antrian penuh hari ini!');
    }

    const { data, error } = await supabase
      .from('antrian')
      .insert([{
        tenant_id: CONFIG.tenant_id,
        nomor: nomorBaru,
        prefix: CONFIG.prefix_antrian,
        nama_pelanggan: nama || 'Pelanggan',
        status: 'waiting'
      }])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Ambil daftar waiting
  async getAntrianWaiting() {
    const { data } = await supabase
      .from('antrian')
      .select('*')
      .eq('tenant_id', CONFIG.tenant_id)
      .eq('status', 'waiting')
      .order('nomor', { ascending: true });

    return data || [];
  },

  // Ambil semua status
  async getSemuaAntrian() {
    const today = new Date();
    today.setHours(0,0,0,0);

    const { data } = await supabase
      .from('antrian')
      .select('*')
      .eq('tenant_id', CONFIG.tenant_id)
      .gte('created_at', today.toISOString())
      .order('nomor', { ascending: true });

    return data || [];
  },

  // Panggil antrian berikutnya
  async panggilBerikutnya() {
    const waiting = await this.getAntrianWaiting();
    if (waiting.length === 0) return null;

    const next = waiting[0];
    const { data, error } = await supabase
      .from('antrian')
      .update({ status: 'called', called_at: new Date().toISOString() })
      .eq('id', next.id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Panggil ulang (udah called tapi mau panggil lagi)
  async panggilUlang(nomor) {
    const { data } = await supabase
      .from('antrian')
      .select('*')
      .eq('tenant_id', CONFIG.tenant_id)
      .eq('nomor', nomor)
      .eq('status', 'called')
      .single();

    return data;
  },

  // Selesai (served)
  async selesai(id) {
    await supabase
      .from('antrian')
      .update({ status: 'served', served_at: new Date().toISOString() })
      .eq('id', id);
  },

  // Antrian yang sedang dipanggil (called)
  async getSedangDipanggil() {
    const { data } = await supabase
      .from('antrian')
      .select('*')
      .eq('tenant_id', CONFIG.tenant_id)
      .eq('status', 'called')
      .order('called_at', { ascending: false })
      .limit(3);

    return data || [];
  },

  // Subscribe realtime (buat display otomatis update)
  subscribe(callback) {
    return supabase
      .channel('antrian-realtime')
      .on('postgres_changes',
        { event: '*', schema: 'public', table: 'antrian',
          filter: `tenant_id=eq.${CONFIG.tenant_id}` },
        callback
      )
      .subscribe();
  }
};
