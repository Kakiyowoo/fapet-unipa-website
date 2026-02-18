// localStorage-based data store for editable content

export interface BeritaItem {
    id: number;
    category: string;
    title: string;
    excerpt: string;
    content: string;
    date: string;
    author: string;
    readTime: string;
    imageUrl: string;
    views: number;
}

export interface DosenItem {
    id: number;
    nama: string;
    nip: string;
    jabatan: string;
    keahlian: string[];
    pendidikan: string;
    foto: string;
    email: string;
    prodi: string;
}

export interface FasilitasItem {
    id: number;
    name: string;
    category: string;
    description: string;
    imageUrl: string;
    features: string[];
}

const STORAGE_KEYS = {
    BERITA: 'fapet_berita',
    DOSEN: 'fapet_dosen',
    FASILITAS: 'fapet_fasilitas',
    STRUKTUR: 'fapet_struktur',
};

// ==================== BERITA ====================

const defaultBerita: BeritaItem[] = [
    {
        id: 1,
        category: 'Akademik',
        title: 'KULIAH UMUM FAPET UNIPA: Upaya Peningkatan Mutu Genetik Sapi Bali di Papua Barat',
        excerpt: 'Fakultas Peternakan UNIPA menyelenggarakan Kuliah Umum dengan Prof. Dr. Ir. Andoyo Supriyantono membahas peningkatan mutu genetik Sapi Bali.',
        content: 'Fakultas Peternakan Universitas Papua (UNIPA) menggelar Kuliah Umum yang menghadirkan Prof. Dr. Ir. Andoyo Supriyantono, MS. sebagai pembicara utama. Kegiatan yang dilaksanakan di Aula Fakultas Peternakan ini diikuti oleh mahasiswa, dosen, dan stakeholder terkait.',
        date: '26 Januari 2026',
        author: 'Tim Humas Fapet',
        readTime: '5 menit',
        imageUrl: 'https://picsum.photos/id/42/800/500',
        views: 342
    },
    {
        id: 2,
        category: 'Kegiatan',
        title: 'Fakultas Peternakan UNIPA Gelar Perayaan Natal 2025',
        excerpt: 'Perayaan Natal berlangsung penuh sukacita dengan tema "Allah Hadir untuk Menyelamatkan Keluarga, Matius 1:21-24".',
        content: 'Fakultas Peternakan Universitas Papua menggelar perayaan Natal 2025 yang berlangsung penuh sukacita di Aula Fakultas Peternakan.',
        date: '11 Desember 2025',
        author: 'Tim Humas Fapet',
        readTime: '3 menit',
        imageUrl: 'https://picsum.photos/id/60/800/500',
        views: 215
    },
    {
        id: 3,
        category: 'Kuliah Umum',
        title: 'Kuliah Umum Dukungan untuk ODHA dengan Pakar Komunikasi Kesehatan',
        excerpt: 'Memperingati Hari HIV/AIDS Sedunia dengan menghadirkan Prof. Nancy Muturi, Ph.D. dari Kansas State University.',
        content: 'Dalam rangka memperingati Hari HIV/AIDS Sedunia, Fakultas Peternakan UNIPA bekerja sama dengan D3 Kesehatan Hewan menggelar Kuliah Umum.',
        date: '3 Desember 2025',
        author: 'Tim Humas Fapet',
        readTime: '4 menit',
        imageUrl: 'https://picsum.photos/id/100/800/500',
        views: 187
    },
    {
        id: 4,
        category: 'Pengabdian',
        title: 'Tim Fapet UNIPA Lakukan Vaksinasi Ternak Gratis di Distrik Warmare',
        excerpt: 'Program pengabdian masyarakat berupa vaksinasi ternak gratis dan penyuluhan kesehatan hewan bagi peternak rakyat Warmare.',
        content: 'Tim pengabdian masyarakat dari Fakultas Peternakan UNIPA melakukan kegiatan vaksinasi ternak gratis dan penyuluhan kesehatan hewan di Distrik Warmare.',
        date: '15 November 2025',
        author: 'Tim Humas Fapet',
        readTime: '3 menit',
        imageUrl: 'https://picsum.photos/id/237/800/500',
        views: 156
    },
    {
        id: 5,
        category: 'Prestasi',
        title: 'Mahasiswa Fapet UNIPA Raih Juara 2 Lomba Karya Tulis Ilmiah Nasional',
        excerpt: 'Tim mahasiswa dari prodi Peternakan berhasil meraih Juara 2 dalam LKTI Nasional di Universitas Brawijaya.',
        content: 'Tim mahasiswa dari Program Studi Peternakan Fakultas Peternakan UNIPA berhasil meraih Juara 2 pada LKTI Nasional di Universitas Brawijaya, Malang.',
        date: '28 Oktober 2025',
        author: 'Tim Humas Fapet',
        readTime: '3 menit',
        imageUrl: 'https://picsum.photos/id/180/800/500',
        views: 423
    },
];

export function getBerita(): BeritaItem[] {
    const stored = localStorage.getItem(STORAGE_KEYS.BERITA);
    if (stored) {
        try { return JSON.parse(stored); } catch { /* fallback */ }
    }
    return defaultBerita;
}

export function saveBerita(data: BeritaItem[]) {
    localStorage.setItem(STORAGE_KEYS.BERITA, JSON.stringify(data));
}

export function addBerita(item: Omit<BeritaItem, 'id'>): BeritaItem {
    const all = getBerita();
    const newId = all.length > 0 ? Math.max(...all.map(b => b.id)) + 1 : 1;
    const newItem = { ...item, id: newId };
    all.unshift(newItem);
    saveBerita(all);
    return newItem;
}

export function updateBerita(id: number, updates: Partial<BeritaItem>) {
    const all = getBerita();
    const idx = all.findIndex(b => b.id === id);
    if (idx !== -1) {
        all[idx] = { ...all[idx], ...updates };
        saveBerita(all);
    }
}

export function deleteBerita(id: number) {
    const all = getBerita().filter(b => b.id !== id);
    saveBerita(all);
}

// ==================== DOSEN ====================

const defaultDosen: DosenItem[] = [
    { id: 1, nama: 'Prof. Dr. Ir. Alexander Yaku, M.Si.', nip: '196512011993031001', jabatan: 'Guru Besar / Dekan', keahlian: ['Produksi Ternak', 'Genetika Ternak'], pendidikan: 'S3 Ilmu Peternakan - IPB', foto: 'https://picsum.photos/id/64/200/200', email: 'a.yaku@unipa.ac.id', prodi: 's1-peternakan' },
    { id: 2, nama: 'Dr. Ir. Bernadeth Watts, M.Si.', nip: '196803151994032001', jabatan: 'Lektor Kepala / Wadek I', keahlian: ['Reproduksi Ternak', 'Bioteknologi'], pendidikan: 'S3 Ilmu Peternakan - UGM', foto: 'https://picsum.photos/id/65/200/200', email: 'b.watts@unipa.ac.id', prodi: 's1-peternakan' },
    { id: 3, nama: 'Dr. Daniel Koibur, S.Pt., M.Si.', nip: '197205101998031002', jabatan: 'Lektor Kepala / Wadek II', keahlian: ['Manajemen Ternak', 'Ekonomi Peternakan'], pendidikan: 'S3 Ilmu Peternakan - IPB', foto: 'https://picsum.photos/id/77/200/200', email: 'd.koibur@unipa.ac.id', prodi: 's1-peternakan' },
    { id: 4, nama: 'Dr. Ir. Deny A. Iyai, M.Sc.', nip: '197608232001121001', jabatan: 'Lektor Kepala', keahlian: ['Sistem Peternakan', 'Agroekologi'], pendidikan: 'S3 Wageningen University', foto: 'https://picsum.photos/id/96/200/200', email: 'd.iyai@unipa.ac.id', prodi: 's1-peternakan' },
    { id: 5, nama: 'Dr. Yubelince Y. Runtunuwu, S.Pt., M.Si.', nip: '197911052005012001', jabatan: 'Lektor / Kaprodi', keahlian: ['Nutrisi Ruminansia', 'Teknologi Pakan'], pendidikan: 'S3 Ilmu Peternakan - UGM', foto: 'https://picsum.photos/id/83/200/200', email: 'y.runtunuwu@unipa.ac.id', prodi: 's1-peternakan' },
    { id: 6, nama: 'Dr. Lukas Yohannes Sonbait, S.Pt., M.Si.', nip: '197712082005011001', jabatan: 'Lektor / Kaprodi', keahlian: ['Nutrisi Ternak', 'Teknologi Pakan'], pendidikan: 'S3 Ilmu Peternakan - IPB', foto: 'https://picsum.photos/id/91/200/200', email: 'l.sonbait@unipa.ac.id', prodi: 's1-nutrisi' },
    { id: 7, nama: 'Dr. Ir. Martha Kayadoe, M.Si.', nip: '196705201994032001', jabatan: 'Lektor Kepala / Wadek III', keahlian: ['Teknologi Fermentasi Pakan', 'Biokimia Nutrisi'], pendidikan: 'S3 Ilmu Peternakan - IPB', foto: 'https://picsum.photos/id/78/200/200', email: 'm.kayadoe@unipa.ac.id', prodi: 's1-nutrisi' },
    { id: 8, nama: 'drh. Priyo Sambodo, M.Vet.', nip: '198504122010121001', jabatan: 'Lektor / Kaprodi', keahlian: ['Parasitologi Veteriner', 'Kesehatan Masyarakat Veteriner'], pendidikan: 'S2 Sains Veteriner - UGM', foto: 'https://picsum.photos/id/84/200/200', email: 'p.sambodo@unipa.ac.id', prodi: 'd3-keswan' },
    { id: 9, nama: 'drh. Dwi Djoko Rahardjo, M.Vet.', nip: '198107152006041001', jabatan: 'Lektor', keahlian: ['Bedah Veteriner', 'Anatomi'], pendidikan: 'S2 Sains Veteriner - UGM', foto: 'https://picsum.photos/id/110/200/200', email: 'd.rahardjo@unipa.ac.id', prodi: 'd3-keswan' },
];

export function getDosen(): DosenItem[] {
    const stored = localStorage.getItem(STORAGE_KEYS.DOSEN);
    if (stored) {
        try { return JSON.parse(stored); } catch { /* fallback */ }
    }
    return defaultDosen;
}

export function saveDosen(data: DosenItem[]) {
    localStorage.setItem(STORAGE_KEYS.DOSEN, JSON.stringify(data));
}

export function addDosen(item: Omit<DosenItem, 'id'>): DosenItem {
    const all = getDosen();
    const newId = all.length > 0 ? Math.max(...all.map(d => d.id)) + 1 : 1;
    const newItem = { ...item, id: newId };
    all.push(newItem);
    saveDosen(all);
    return newItem;
}

export function updateDosen(id: number, updates: Partial<DosenItem>) {
    const all = getDosen();
    const idx = all.findIndex(d => d.id === id);
    if (idx !== -1) {
        all[idx] = { ...all[idx], ...updates };
        saveDosen(all);
    }
}

export function deleteDosen(id: number) {
    const all = getDosen().filter(d => d.id !== id);
    saveDosen(all);
}

// ==================== STRUKTUR ORGANISASI ====================

export interface StrukturItem {
    id: number;
    jabatan: string;
    nama: string;
    foto: string;
}

const defaultStruktur: StrukturItem[] = [
    { id: 1, jabatan: 'Dekan', nama: 'Prof. Dr. Ir. Alexander Yaku, M.Si.', foto: 'https://picsum.photos/id/64/200/200' },
    { id: 2, jabatan: 'Wakil Dekan I (Akademik)', nama: 'Dr. Ir. Bernadeth Watts, M.Si.', foto: 'https://picsum.photos/id/65/200/200' },
    { id: 3, jabatan: 'Wakil Dekan II (Keuangan & SDM)', nama: 'Dr. Daniel Koibur, S.Pt., M.Si.', foto: 'https://picsum.photos/id/77/200/200' },
    { id: 4, jabatan: 'Wakil Dekan III (Kemahasiswaan)', nama: 'Dr. Ir. Martha Kayadoe, M.Si.', foto: 'https://picsum.photos/id/78/200/200' },
    { id: 5, jabatan: 'Kaprodi S1 Peternakan', nama: 'Dr. Yubelince Y. Runtunuwu, S.Pt., M.Si.', foto: 'https://picsum.photos/id/83/200/200' },
    { id: 6, jabatan: 'Kaprodi D3 Kesehatan Hewan', nama: 'drh. Priyo Sambodo, M.Vet.', foto: 'https://picsum.photos/id/84/200/200' },
    { id: 7, jabatan: 'Kaprodi S1 Nutrisi dan Teknologi Pakan', nama: 'Dr. Lukas Yohannes Sonbait, S.Pt., M.Si.', foto: 'https://picsum.photos/id/91/200/200' },
    { id: 8, jabatan: 'Kepala Lab. Terpadu', nama: 'Dr. Ir. Deny A. Iyai, M.Sc.', foto: 'https://picsum.photos/id/96/200/200' },
];

export function getStruktur(): StrukturItem[] {
    const stored = localStorage.getItem(STORAGE_KEYS.STRUKTUR);
    if (stored) {
        try { return JSON.parse(stored); } catch { /* fallback */ }
    }
    return defaultStruktur;
}

export function saveStruktur(data: StrukturItem[]) {
    localStorage.setItem(STORAGE_KEYS.STRUKTUR, JSON.stringify(data));
}

export function addStruktur(item: Omit<StrukturItem, 'id'>): StrukturItem {
    const all = getStruktur();
    const newId = all.length > 0 ? Math.max(...all.map(s => s.id)) + 1 : 1;
    const newItem = { ...item, id: newId };
    all.push(newItem);
    saveStruktur(all);
    return newItem;
}

export function updateStruktur(id: number, updates: Partial<StrukturItem>) {
    const all = getStruktur();
    const idx = all.findIndex(s => s.id === id);
    if (idx !== -1) {
        all[idx] = { ...all[idx], ...updates };
        saveStruktur(all);
    }
}

export function deleteStruktur(id: number) {
    const all = getStruktur().filter(s => s.id !== id);
    saveStruktur(all);
}

export function reorderStruktur(fromIndex: number, toIndex: number) {
    const all = getStruktur();
    const [moved] = all.splice(fromIndex, 1);
    all.splice(toIndex, 0, moved);
    saveStruktur(all);
}

// ==================== RESET ====================

export function resetAllData() {
    localStorage.removeItem(STORAGE_KEYS.BERITA);
    localStorage.removeItem(STORAGE_KEYS.DOSEN);
    localStorage.removeItem(STORAGE_KEYS.FASILITAS);
    localStorage.removeItem(STORAGE_KEYS.STRUKTUR);
}
