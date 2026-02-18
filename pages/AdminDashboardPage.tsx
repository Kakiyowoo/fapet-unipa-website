import React, { useState, useEffect } from 'react';
import {
    LayoutDashboard, Newspaper, GraduationCap, Settings, LogOut,
    Plus, Edit3, Trash2, Save, X, Search, Eye, Users,
    TrendingUp, FileText, ChevronRight, AlertTriangle,
    CheckCircle, RefreshCw, Menu, Upload, ImageIcon, Link2,
    ArrowUp, ArrowDown, Network
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import {
    getBerita, addBerita, updateBerita, deleteBerita,
    getDosen, addDosen, updateDosen, deleteDosen,
    getStruktur, addStruktur, updateStruktur, deleteStruktur, reorderStruktur,
    resetAllData, BeritaItem, DosenItem, StrukturItem
} from '../store/dataStore';

type AdminTab = 'overview' | 'berita' | 'dosen' | 'struktur' | 'settings';

const AdminDashboardPage: React.FC = () => {
    const { adminName, logout, isAuthenticated } = useAuth();
    const [activeTab, setActiveTab] = useState<AdminTab>('overview');
    const [sidebarOpen, setSidebarOpen] = useState(true);

    useEffect(() => {
        if (!isAuthenticated) {
            window.location.hash = '#/admin';
        }
    }, [isAuthenticated]);

    const sidebarItems: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
        { id: 'overview', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
        { id: 'berita', label: 'Kelola Berita', icon: <Newspaper size={20} /> },
        { id: 'dosen', label: 'Kelola Dosen', icon: <GraduationCap size={20} /> },
        { id: 'struktur', label: 'Struktur Organisasi', icon: <Network size={20} /> },
        { id: 'settings', label: 'Pengaturan', icon: <Settings size={20} /> },
    ];

    return (
        <div className="min-h-screen bg-slate-100 flex">
            {/* Sidebar */}
            <aside className={`fixed lg:static inset-y-0 left-0 z-40 bg-slate-900 text-white transition-all duration-300 flex flex-col ${sidebarOpen ? 'w-64' : 'w-0 lg:w-20'} overflow-hidden`}>
                <div className="p-6 border-b border-slate-800 flex items-center gap-3 flex-shrink-0">
                    <div className="w-10 h-10 bg-red-700 rounded-xl flex items-center justify-center flex-shrink-0">
                        <LayoutDashboard size={20} />
                    </div>
                    {sidebarOpen && (
                        <div className="overflow-hidden">
                            <h1 className="font-bold text-sm whitespace-nowrap">Admin Panel</h1>
                            <p className="text-slate-400 text-xs whitespace-nowrap">Fapet UNIPA</p>
                        </div>
                    )}
                </div>

                <nav className="flex-1 py-6 px-3 space-y-1">
                    {sidebarItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === item.id
                                ? 'bg-red-700 text-white shadow-lg shadow-red-900/30'
                                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                                }`}
                        >
                            {item.icon}
                            {sidebarOpen && <span className="whitespace-nowrap">{item.label}</span>}
                        </button>
                    ))}
                </nav>

                <div className="p-4 border-t border-slate-800">
                    <button
                        onClick={logout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-slate-400 hover:bg-red-900/30 hover:text-red-400 transition-all"
                    >
                        <LogOut size={20} />
                        {sidebarOpen && <span>Keluar</span>}
                    </button>
                </div>
            </aside>

            {/* Backdrop for mobile */}
            {sidebarOpen && (
                <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)}></div>
            )}

            {/* Main */}
            <main className="flex-1 flex flex-col min-h-screen overflow-x-hidden">
                {/* Top Bar */}
                <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-20">
                    <div className="flex items-center gap-4">
                        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-gray-500 hover:text-gray-700 transition-colors">
                            <Menu size={24} />
                        </button>
                        <div>
                            <h2 className="font-bold text-gray-900 text-lg">{sidebarItems.find(s => s.id === activeTab)?.label}</h2>
                            <p className="text-gray-400 text-xs">Selamat datang, {adminName}</p>
                        </div>
                    </div>
                    <a href="#/" className="text-sm text-red-700 hover:text-red-800 font-bold flex items-center gap-2">
                        <Eye size={16} /> Lihat Website
                    </a>
                </header>

                {/* Content */}
                <div className="flex-1 p-6">
                    {activeTab === 'overview' && <OverviewTab />}
                    {activeTab === 'berita' && <BeritaTab />}
                    {activeTab === 'dosen' && <DosenTab />}
                    {activeTab === 'struktur' && <StrukturTab />}
                    {activeTab === 'settings' && <SettingsTab />}
                </div>
            </main>
        </div>
    );
};

/* ==================== Overview Tab ==================== */
const OverviewTab: React.FC = () => {
    const berita = getBerita();
    const dosen = getDosen();

    const stats = [
        { label: 'Total Berita', value: berita.length, icon: <Newspaper size={24} />, color: 'bg-blue-500' },
        { label: 'Total Dosen', value: dosen.length, icon: <GraduationCap size={24} />, color: 'bg-green-500' },
        { label: 'Total Views', value: berita.reduce((s, b) => s + b.views, 0), icon: <Eye size={24} />, color: 'bg-purple-500' },
        { label: 'Prodi', value: 3, icon: <Users size={24} />, color: 'bg-orange-500' },
    ];

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((s, idx) => (
                    <div key={idx} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`${s.color} text-white p-3 rounded-xl`}>{s.icon}</div>
                            <TrendingUp size={16} className="text-green-500" />
                        </div>
                        <div className="text-3xl font-bold text-gray-900 mb-1">{s.value}</div>
                        <div className="text-gray-500 text-sm">{s.label}</div>
                    </div>
                ))}
            </div>

            {/* Recent Content */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><Newspaper size={18} /> Berita Terbaru</h3>
                    <div className="space-y-3">
                        {berita.slice(0, 5).map(b => (
                            <div key={b.id} className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl">
                                <img src={b.imageUrl} alt="" className="w-12 h-12 rounded-lg object-cover flex-shrink-0" />
                                <div className="overflow-hidden">
                                    <h4 className="font-semibold text-gray-900 text-sm truncate">{b.title}</h4>
                                    <p className="text-gray-400 text-xs">{b.date} · {b.views} views</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><GraduationCap size={18} /> Dosen per Prodi</h3>
                    {[
                        { label: 'S1 Peternakan', key: 's1-peternakan', color: 'bg-red-500' },
                        { label: 'S1 Nutrisi & Teknologi Pakan', key: 's1-nutrisi', color: 'bg-blue-500' },
                        { label: 'D3 Kesehatan Hewan', key: 'd3-keswan', color: 'bg-green-500' },
                    ].map(p => {
                        const count = dosen.filter(d => d.prodi === p.key).length;
                        return (
                            <div key={p.key} className="flex items-center gap-4 p-3 bg-slate-50 rounded-xl mb-3">
                                <div className={`w-3 h-3 rounded-full ${p.color}`}></div>
                                <span className="text-gray-700 text-sm font-medium flex-grow">{p.label}</span>
                                <span className="text-gray-900 font-bold">{count}</span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

/* ==================== Berita Tab ==================== */
const BeritaTab: React.FC = () => {
    const [beritaList, setBeritaList] = useState<BeritaItem[]>([]);
    const [showForm, setShowForm] = useState(false);
    const [editItem, setEditItem] = useState<BeritaItem | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);
    const [successMsg, setSuccessMsg] = useState('');

    // Form state
    const [formData, setFormData] = useState({
        category: 'Akademik',
        title: '',
        excerpt: '',
        content: '',
        date: '',
        author: 'Tim Humas Fapet',
        readTime: '3 menit',
        imageUrl: '',
        views: 0
    });

    useEffect(() => {
        loadData();
    }, []);

    const loadData = () => {
        setBeritaList(getBerita());
    };

    const resetForm = () => {
        setFormData({
            category: 'Akademik', title: '', excerpt: '', content: '',
            date: '', author: 'Tim Humas Fapet', readTime: '3 menit', imageUrl: '', views: 0
        });
        setEditItem(null);
        setShowForm(false);
    };

    const showSuccess = (msg: string) => {
        setSuccessMsg(msg);
        setTimeout(() => setSuccessMsg(''), 3000);
    };

    const handleSave = () => {
        if (!formData.title || !formData.content) return;
        if (editItem) {
            updateBerita(editItem.id, formData);
            showSuccess('Berita berhasil diperbarui!');
        } else {
            addBerita(formData);
            showSuccess('Berita berhasil ditambahkan!');
        }
        loadData();
        resetForm();
    };

    const handleEdit = (item: BeritaItem) => {
        setFormData({
            category: item.category,
            title: item.title,
            excerpt: item.excerpt,
            content: item.content,
            date: item.date,
            author: item.author,
            readTime: item.readTime,
            imageUrl: item.imageUrl,
            views: item.views
        });
        setEditItem(item);
        setShowForm(true);
    };

    const handleDelete = (id: number) => {
        deleteBerita(id);
        loadData();
        setDeleteConfirm(null);
        showSuccess('Berita berhasil dihapus!');
    };

    const filtered = beritaList.filter(b =>
        b.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const categories = ['Akademik', 'Kegiatan', 'Kuliah Umum', 'Pengabdian', 'Prestasi'];

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Success Message */}
            {successMsg && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3 text-green-700 text-sm animate-fade-in">
                    <CheckCircle size={18} /> {successMsg}
                </div>
            )}

            {/* Header Actions */}
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                <div className="relative flex-grow max-w-md">
                    <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Cari berita..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-12 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500/20 text-sm"
                    />
                </div>
                <button
                    onClick={() => { resetForm(); setShowForm(true); }}
                    className="bg-red-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-red-800 transition-colors shadow-sm"
                >
                    <Plus size={18} /> Tambah Berita
                </button>
            </div>

            {/* Form Modal */}
            {showForm && (
                <div className="fixed inset-0 z-50 bg-black/50 flex items-start justify-center p-4 pt-16 overflow-y-auto">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl animate-fade-in-up">
                        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                            <h3 className="font-bold text-gray-900 text-lg">{editItem ? 'Edit Berita' : 'Tambah Berita Baru'}</h3>
                            <button onClick={resetForm} className="text-gray-400 hover:text-gray-600"><X size={24} /></button>
                        </div>
                        <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
                            {/* Category */}
                            <div>
                                <label className="block text-gray-700 text-xs font-bold uppercase tracking-wider mb-2">Kategori</label>
                                <select
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 bg-white"
                                >
                                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                            {/* Title */}
                            <div>
                                <label className="block text-gray-700 text-xs font-bold uppercase tracking-wider mb-2">Judul *</label>
                                <input
                                    type="text"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    placeholder="Masukkan judul berita"
                                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20"
                                />
                            </div>
                            {/* Excerpt */}
                            <div>
                                <label className="block text-gray-700 text-xs font-bold uppercase tracking-wider mb-2">Ringkasan</label>
                                <textarea
                                    value={formData.excerpt}
                                    onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                                    placeholder="Ringkasan singkat berita"
                                    rows={2}
                                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 resize-none"
                                />
                            </div>
                            {/* Content */}
                            <div>
                                <label className="block text-gray-700 text-xs font-bold uppercase tracking-wider mb-2">Konten *</label>
                                <textarea
                                    value={formData.content}
                                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                    placeholder="Isi berita lengkap"
                                    rows={6}
                                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 resize-none"
                                />
                            </div>
                            {/* Date & Author */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-gray-700 text-xs font-bold uppercase tracking-wider mb-2">Tanggal</label>
                                    <input
                                        type="text"
                                        value={formData.date}
                                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                        placeholder="26 Januari 2026"
                                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 text-xs font-bold uppercase tracking-wider mb-2">Penulis</label>
                                    <input
                                        type="text"
                                        value={formData.author}
                                        onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20"
                                    />
                                </div>
                            </div>
                            {/* Image Upload */}
                            <div>
                                <label className="block text-gray-700 text-xs font-bold uppercase tracking-wider mb-2">Gambar</label>
                                <ImageUploader
                                    value={formData.imageUrl}
                                    onChange={(url) => setFormData({ ...formData, imageUrl: url })}
                                    aspectLabel="Landscape (16:9)"
                                />
                            </div>
                        </div>
                        <div className="p-6 border-t border-gray-100 flex justify-end gap-3">
                            <button onClick={resetForm} className="px-5 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                                Batal
                            </button>
                            <button
                                onClick={handleSave}
                                disabled={!formData.title || !formData.content}
                                className="px-5 py-2.5 bg-red-700 text-white rounded-xl text-sm font-bold hover:bg-red-800 transition-colors flex items-center gap-2 disabled:opacity-50"
                            >
                                <Save size={16} /> {editItem ? 'Perbarui' : 'Simpan'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-slate-50 border-b border-gray-100">
                                <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider p-4">#</th>
                                <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider p-4">Berita</th>
                                <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider p-4">Kategori</th>
                                <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider p-4">Tanggal</th>
                                <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider p-4">Views</th>
                                <th className="text-right text-xs font-bold text-gray-500 uppercase tracking-wider p-4">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((b, idx) => (
                                <tr key={b.id} className="border-b border-gray-50 hover:bg-slate-50/50 transition-colors">
                                    <td className="p-4 text-sm text-gray-400">{idx + 1}</td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <img src={b.imageUrl} alt="" className="w-12 h-10 rounded-lg object-cover flex-shrink-0 border border-gray-100" />
                                            <div className="max-w-xs">
                                                <h4 className="font-semibold text-gray-900 text-sm truncate">{b.title}</h4>
                                                <p className="text-gray-400 text-xs truncate">{b.excerpt}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <span className="bg-red-100 text-red-800 text-xs font-bold px-3 py-1 rounded-full">{b.category}</span>
                                    </td>
                                    <td className="p-4 text-sm text-gray-500">{b.date}</td>
                                    <td className="p-4 text-sm text-gray-500">{b.views}</td>
                                    <td className="p-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => handleEdit(b)}
                                                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                title="Edit"
                                            >
                                                <Edit3 size={16} />
                                            </button>
                                            {deleteConfirm === b.id ? (
                                                <div className="flex items-center gap-1">
                                                    <button onClick={() => handleDelete(b.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg text-xs font-bold">Ya</button>
                                                    <button onClick={() => setDeleteConfirm(null)} className="p-2 text-gray-400 hover:bg-gray-50 rounded-lg text-xs font-bold">Tidak</button>
                                                </div>
                                            ) : (
                                                <button
                                                    onClick={() => setDeleteConfirm(b.id)}
                                                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                                    title="Hapus"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {filtered.length === 0 && (
                    <div className="text-center py-12 text-gray-400">
                        <Newspaper size={32} className="mx-auto mb-2 opacity-20" />
                        <p className="text-sm">Tidak ada berita ditemukan.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

/* ==================== Dosen Tab ==================== */
const DosenTab: React.FC = () => {
    const [dosenList, setDosenList] = useState<DosenItem[]>([]);
    const [showForm, setShowForm] = useState(false);
    const [editItem, setEditItem] = useState<DosenItem | null>(null);
    const [filterProdi, setFilterProdi] = useState('semua');
    const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);
    const [successMsg, setSuccessMsg] = useState('');

    const [formData, setFormData] = useState({
        nama: '', nip: '', jabatan: '', keahlian: '' as string | string[],
        pendidikan: '', foto: '', email: '', prodi: 's1-peternakan'
    });

    useEffect(() => { loadData(); }, []);

    const loadData = () => { setDosenList(getDosen()); };

    const resetForm = () => {
        setFormData({ nama: '', nip: '', jabatan: '', keahlian: '', pendidikan: '', foto: '', email: '', prodi: 's1-peternakan' });
        setEditItem(null);
        setShowForm(false);
    };

    const showSuccess = (msg: string) => {
        setSuccessMsg(msg);
        setTimeout(() => setSuccessMsg(''), 3000);
    };

    const handleSave = () => {
        if (!formData.nama) return;
        const keahlianArr = typeof formData.keahlian === 'string'
            ? formData.keahlian.split(',').map(s => s.trim()).filter(Boolean)
            : formData.keahlian;

        const data = { ...formData, keahlian: keahlianArr };

        if (editItem) {
            updateDosen(editItem.id, data);
            showSuccess('Data dosen berhasil diperbarui!');
        } else {
            addDosen(data);
            showSuccess('Dosen berhasil ditambahkan!');
        }
        loadData();
        resetForm();
    };

    const handleEdit = (item: DosenItem) => {
        setFormData({
            nama: item.nama, nip: item.nip, jabatan: item.jabatan,
            keahlian: item.keahlian.join(', '), pendidikan: item.pendidikan,
            foto: item.foto, email: item.email, prodi: item.prodi
        });
        setEditItem(item);
        setShowForm(true);
    };

    const handleDelete = (id: number) => {
        deleteDosen(id);
        loadData();
        setDeleteConfirm(null);
        showSuccess('Dosen berhasil dihapus!');
    };

    const prodiOptions = [
        { value: 's1-peternakan', label: 'S1 Peternakan' },
        { value: 's1-nutrisi', label: 'S1 Nutrisi & Teknologi Pakan' },
        { value: 'd3-keswan', label: 'D3 Kesehatan Hewan' },
    ];

    const filtered = filterProdi === 'semua' ? dosenList : dosenList.filter(d => d.prodi === filterProdi);

    return (
        <div className="space-y-6 animate-fade-in">
            {successMsg && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3 text-green-700 text-sm animate-fade-in">
                    <CheckCircle size={18} /> {successMsg}
                </div>
            )}

            {/* Header */}
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                <div className="flex flex-wrap gap-2">
                    <button onClick={() => setFilterProdi('semua')} className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${filterProdi === 'semua' ? 'bg-red-700 text-white' : 'bg-white text-gray-500 hover:bg-red-50'}`}>
                        Semua
                    </button>
                    {prodiOptions.map(p => (
                        <button key={p.value} onClick={() => setFilterProdi(p.value)} className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${filterProdi === p.value ? 'bg-red-700 text-white' : 'bg-white text-gray-500 hover:bg-red-50'}`}>
                            {p.label}
                        </button>
                    ))}
                </div>
                <button
                    onClick={() => { resetForm(); setShowForm(true); }}
                    className="bg-red-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-red-800 transition-colors shadow-sm"
                >
                    <Plus size={18} /> Tambah Dosen
                </button>
            </div>

            {/* Form Modal */}
            {showForm && (
                <div className="fixed inset-0 z-50 bg-black/50 flex items-start justify-center p-4 pt-16 overflow-y-auto">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl animate-fade-in-up">
                        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                            <h3 className="font-bold text-gray-900 text-lg">{editItem ? 'Edit Dosen' : 'Tambah Dosen Baru'}</h3>
                            <button onClick={resetForm} className="text-gray-400 hover:text-gray-600"><X size={24} /></button>
                        </div>
                        <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="col-span-2">
                                    <label className="block text-gray-700 text-xs font-bold uppercase tracking-wider mb-2">Nama Lengkap *</label>
                                    <input type="text" value={formData.nama} onChange={(e) => setFormData({ ...formData, nama: e.target.value })} placeholder="Prof. Dr. Ir. ..." className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20" />
                                </div>
                                <div>
                                    <label className="block text-gray-700 text-xs font-bold uppercase tracking-wider mb-2">NIP</label>
                                    <input type="text" value={formData.nip} onChange={(e) => setFormData({ ...formData, nip: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20" />
                                </div>
                                <div>
                                    <label className="block text-gray-700 text-xs font-bold uppercase tracking-wider mb-2">Program Studi</label>
                                    <select value={formData.prodi} onChange={(e) => setFormData({ ...formData, prodi: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 bg-white">
                                        {prodiOptions.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-gray-700 text-xs font-bold uppercase tracking-wider mb-2">Jabatan</label>
                                    <input type="text" value={formData.jabatan} onChange={(e) => setFormData({ ...formData, jabatan: e.target.value })} placeholder="Lektor Kepala" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20" />
                                </div>
                                <div>
                                    <label className="block text-gray-700 text-xs font-bold uppercase tracking-wider mb-2">Pendidikan Terakhir</label>
                                    <input type="text" value={formData.pendidikan} onChange={(e) => setFormData({ ...formData, pendidikan: e.target.value })} placeholder="S3 Ilmu Peternakan - IPB" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20" />
                                </div>
                                <div className="col-span-2">
                                    <label className="block text-gray-700 text-xs font-bold uppercase tracking-wider mb-2">Keahlian <span className="text-gray-400 normal-case font-normal">(pisahkan dengan koma)</span></label>
                                    <input type="text" value={formData.keahlian} onChange={(e) => setFormData({ ...formData, keahlian: e.target.value })} placeholder="Nutrisi Ternak, Teknologi Pakan" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20" />
                                </div>
                                <div>
                                    <label className="block text-gray-700 text-xs font-bold uppercase tracking-wider mb-2">Email</label>
                                    <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="nama@unipa.ac.id" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20" />
                                </div>
                                <div className="col-span-2">
                                    <label className="block text-gray-700 text-xs font-bold uppercase tracking-wider mb-2">Foto Dosen</label>
                                    <ImageUploader
                                        value={formData.foto}
                                        onChange={(url) => setFormData({ ...formData, foto: url })}
                                        aspectLabel="Pas foto (1:1)"
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="p-6 border-t border-gray-100 flex justify-end gap-3">
                            <button onClick={resetForm} className="px-5 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50">Batal</button>
                            <button onClick={handleSave} disabled={!formData.nama} className="px-5 py-2.5 bg-red-700 text-white rounded-xl text-sm font-bold hover:bg-red-800 flex items-center gap-2 disabled:opacity-50">
                                <Save size={16} /> {editItem ? 'Perbarui' : 'Simpan'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {filtered.map((dosen, idx) => (
                    <div key={dosen.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all group">
                        <div className="bg-gradient-to-br from-red-700 to-red-900 h-16 relative">
                            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2">
                                <img src={dosen.foto} alt={dosen.nama} className="w-16 h-16 rounded-full border-3 border-white object-cover shadow-md" />
                            </div>
                        </div>
                        <div className="pt-10 pb-5 px-4 text-center">
                            <h4 className="font-bold text-gray-900 text-xs leading-tight mb-1">{dosen.nama}</h4>
                            <span className="text-red-700 text-[10px] font-semibold">{dosen.jabatan}</span>
                            <div className="flex flex-wrap justify-center gap-1 mt-3">
                                {dosen.keahlian.slice(0, 2).map((s, i) => (
                                    <span key={i} className="bg-red-50 text-red-700 text-[9px] font-bold px-2 py-0.5 rounded-full">{s}</span>
                                ))}
                            </div>
                            <div className="text-[10px] text-gray-400 mt-2">
                                {prodiOptions.find(p => p.value === dosen.prodi)?.label}
                            </div>
                            <div className="flex justify-center gap-2 mt-4 pt-3 border-t border-gray-100">
                                <button onClick={() => handleEdit(dosen)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"><Edit3 size={14} /></button>
                                {deleteConfirm === dosen.id ? (
                                    <div className="flex gap-1">
                                        <button onClick={() => handleDelete(dosen.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg text-[10px] font-bold">Ya, Hapus</button>
                                        <button onClick={() => setDeleteConfirm(null)} className="p-2 text-gray-400 hover:bg-gray-50 rounded-lg text-[10px] font-bold">Batal</button>
                                    </div>
                                ) : (
                                    <button onClick={() => setDeleteConfirm(dosen.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 size={14} /></button>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            {filtered.length === 0 && (
                <div className="text-center py-12 text-gray-400 bg-white rounded-2xl">
                    <GraduationCap size={32} className="mx-auto mb-2 opacity-20" />
                    <p className="text-sm">Tidak ada dosen ditemukan.</p>
                </div>
            )}
        </div>
    );
};

/* ==================== Settings Tab ==================== */
const SettingsTab: React.FC = () => {
    const [showResetConfirm, setShowResetConfirm] = useState(false);
    const { logout } = useAuth();

    const handleReset = () => {
        resetAllData();
        setShowResetConfirm(false);
        window.location.reload();
    };

    return (
        <div className="max-w-2xl space-y-6 animate-fade-in">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-2">Informasi Akun</h3>
                <p className="text-gray-500 text-sm mb-4">Kelola informasi login admin.</p>
                <div className="bg-slate-50 rounded-xl p-4 space-y-2">
                    <div className="flex justify-between"><span className="text-gray-500 text-sm">Username</span><span className="font-bold text-sm">admin</span></div>
                    <div className="flex justify-between"><span className="text-gray-500 text-sm">Password</span><span className="font-bold text-sm">••••••••</span></div>
                </div>
                <p className="text-gray-400 text-xs mt-3 italic">Untuk mengubah kredensial, edit file <code className="bg-gray-100 px-1 rounded">contexts/AuthContext.tsx</code></p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-2">Penyimpanan Data</h3>
                <p className="text-gray-500 text-sm mb-4">Data disimpan di localStorage browser. Menghapus cache browser akan menghapus semua data.</p>

                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-4">
                    <div className="flex items-start gap-3">
                        <AlertTriangle size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
                        <div>
                            <h4 className="font-bold text-amber-800 text-sm">Zona Berbahaya</h4>
                            <p className="text-amber-700 text-xs mt-1">Reset data akan mengembalikan semua konten ke data default. Tindakan ini tidak dapat dibatalkan.</p>
                        </div>
                    </div>
                </div>

                {showResetConfirm ? (
                    <div className="flex gap-3">
                        <button onClick={handleReset} className="px-5 py-2.5 bg-red-600 text-white rounded-xl text-sm font-bold hover:bg-red-700 flex items-center gap-2">
                            <AlertTriangle size={16} /> Ya, Reset Semua Data
                        </button>
                        <button onClick={() => setShowResetConfirm(false)} className="px-5 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50">
                            Batal
                        </button>
                    </div>
                ) : (
                    <button onClick={() => setShowResetConfirm(true)} className="px-5 py-2.5 border-2 border-red-300 text-red-600 rounded-xl text-sm font-bold hover:bg-red-50 flex items-center gap-2">
                        <RefreshCw size={16} /> Reset Data ke Default
                    </button>
                )}
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-2">Sesi Login</h3>
                <p className="text-gray-500 text-sm mb-4">Sesi login berlaku selama 24 jam.</p>
                <button onClick={logout} className="px-5 py-2.5 bg-slate-800 text-white rounded-xl text-sm font-bold hover:bg-slate-900 flex items-center gap-2">
                    <LogOut size={16} /> Logout dari Admin
                </button>
            </div>
        </div>
    );
};

/* ==================== Struktur Organisasi Tab ==================== */
const StrukturTab: React.FC = () => {
    const [strukturList, setStrukturList] = useState<StrukturItem[]>([]);
    const [showForm, setShowForm] = useState(false);
    const [editItem, setEditItem] = useState<StrukturItem | null>(null);
    const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);
    const [successMsg, setSuccessMsg] = useState('');

    const [formData, setFormData] = useState({
        jabatan: '', nama: '', foto: ''
    });

    useEffect(() => { loadData(); }, []);

    const loadData = () => { setStrukturList(getStruktur()); };

    const resetForm = () => {
        setFormData({ jabatan: '', nama: '', foto: '' });
        setEditItem(null);
        setShowForm(false);
    };

    const showSuccess = (msg: string) => {
        setSuccessMsg(msg);
        setTimeout(() => setSuccessMsg(''), 3000);
    };

    const handleSave = () => {
        if (!formData.jabatan || !formData.nama) return;
        if (editItem) {
            updateStruktur(editItem.id, formData);
            showSuccess('Data struktur berhasil diperbarui!');
        } else {
            addStruktur(formData);
            showSuccess('Anggota berhasil ditambahkan!');
        }
        loadData();
        resetForm();
    };

    const handleEdit = (item: StrukturItem) => {
        setFormData({ jabatan: item.jabatan, nama: item.nama, foto: item.foto });
        setEditItem(item);
        setShowForm(true);
    };

    const handleDelete = (id: number) => {
        deleteStruktur(id);
        loadData();
        setDeleteConfirm(null);
        showSuccess('Anggota berhasil dihapus!');
    };

    const handleMoveUp = (index: number) => {
        if (index === 0) return;
        reorderStruktur(index, index - 1);
        loadData();
    };

    const handleMoveDown = (index: number) => {
        if (index >= strukturList.length - 1) return;
        reorderStruktur(index, index + 1);
        loadData();
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {successMsg && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3 text-green-700 text-sm animate-fade-in">
                    <CheckCircle size={18} /> {successMsg}
                </div>
            )}

            {/* Header */}
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                <div>
                    <h3 className="text-lg font-bold text-gray-900">Struktur Organisasi</h3>
                    <p className="text-gray-400 text-sm">Kelola pimpinan dan jajaran struktural fakultas. Urutan pertama ditampilkan sebagai Dekan/Ketua.</p>
                </div>
                <button
                    onClick={() => { resetForm(); setShowForm(true); }}
                    className="bg-red-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-red-800 transition-colors shadow-sm"
                >
                    <Plus size={18} /> Tambah Anggota
                </button>
            </div>

            {/* Form Modal */}
            {showForm && (
                <div className="fixed inset-0 z-50 bg-black/50 flex items-start justify-center p-4 pt-16 overflow-y-auto">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg animate-fade-in-up">
                        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                            <h3 className="font-bold text-gray-900 text-lg">{editItem ? 'Edit Anggota' : 'Tambah Anggota Baru'}</h3>
                            <button onClick={resetForm} className="text-gray-400 hover:text-gray-600"><X size={24} /></button>
                        </div>
                        <div className="p-6 space-y-5">
                            <div>
                                <label className="block text-gray-700 text-xs font-bold uppercase tracking-wider mb-2">Jabatan *</label>
                                <input
                                    type="text"
                                    value={formData.jabatan}
                                    onChange={(e) => setFormData({ ...formData, jabatan: e.target.value })}
                                    placeholder="Dekan / Wakil Dekan I / Kaprodi ..."
                                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20"
                                />
                            </div>
                            <div>
                                <label className="block text-gray-700 text-xs font-bold uppercase tracking-wider mb-2">Nama Lengkap *</label>
                                <input
                                    type="text"
                                    value={formData.nama}
                                    onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                                    placeholder="Prof. Dr. Ir. ..."
                                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20"
                                />
                            </div>
                            <div>
                                <label className="block text-gray-700 text-xs font-bold uppercase tracking-wider mb-2">Foto</label>
                                <ImageUploader
                                    value={formData.foto}
                                    onChange={(url) => setFormData({ ...formData, foto: url })}
                                    aspectLabel="Pas foto (1:1)"
                                />
                            </div>
                        </div>
                        <div className="p-6 border-t border-gray-100 flex justify-end gap-3">
                            <button onClick={resetForm} className="px-5 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50">Batal</button>
                            <button
                                onClick={handleSave}
                                disabled={!formData.jabatan || !formData.nama}
                                className="px-5 py-2.5 bg-red-700 text-white rounded-xl text-sm font-bold hover:bg-red-800 flex items-center gap-2 disabled:opacity-50"
                            >
                                <Save size={16} /> {editItem ? 'Perbarui' : 'Simpan'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* List */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-slate-50 border-b border-gray-100">
                                <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider p-4 w-16">Urutan</th>
                                <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider p-4">Anggota</th>
                                <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider p-4">Jabatan</th>
                                <th className="text-center text-xs font-bold text-gray-500 uppercase tracking-wider p-4 w-32">Pindah</th>
                                <th className="text-right text-xs font-bold text-gray-500 uppercase tracking-wider p-4 w-28">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {strukturList.map((item, idx) => (
                                <tr key={item.id} className={`border-b border-gray-50 hover:bg-slate-50/50 transition-colors ${idx === 0 ? 'bg-red-50/30' : ''}`}>
                                    <td className="p-4">
                                        <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold ${idx === 0 ? 'bg-red-700 text-white' : 'bg-slate-100 text-gray-500'}`}>
                                            {idx + 1}
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <img src={item.foto} alt="" className="w-10 h-10 rounded-full object-cover flex-shrink-0 border-2 border-gray-100" />
                                            <div>
                                                <h4 className="font-semibold text-gray-900 text-sm">{item.nama}</h4>
                                                {idx === 0 && <span className="text-[10px] bg-red-100 text-red-700 font-bold px-2 py-0.5 rounded-full">Pimpinan Utama</span>}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <span className="bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1 rounded-full">{item.jabatan}</span>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center justify-center gap-1">
                                            <button
                                                onClick={() => handleMoveUp(idx)}
                                                disabled={idx === 0}
                                                className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg disabled:opacity-20 disabled:cursor-not-allowed transition-colors"
                                                title="Pindah ke atas"
                                            >
                                                <ArrowUp size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleMoveDown(idx)}
                                                disabled={idx === strukturList.length - 1}
                                                className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg disabled:opacity-20 disabled:cursor-not-allowed transition-colors"
                                                title="Pindah ke bawah"
                                            >
                                                <ArrowDown size={16} />
                                            </button>
                                        </div>
                                    </td>
                                    <td className="p-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => handleEdit(item)}
                                                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                title="Edit"
                                            >
                                                <Edit3 size={16} />
                                            </button>
                                            {deleteConfirm === item.id ? (
                                                <div className="flex items-center gap-1">
                                                    <button onClick={() => handleDelete(item.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg text-xs font-bold">Ya</button>
                                                    <button onClick={() => setDeleteConfirm(null)} className="p-2 text-gray-400 hover:bg-gray-50 rounded-lg text-xs font-bold">Tidak</button>
                                                </div>
                                            ) : (
                                                <button
                                                    onClick={() => setDeleteConfirm(item.id)}
                                                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                                    title="Hapus"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {strukturList.length === 0 && (
                    <div className="text-center py-12 text-gray-400">
                        <Network size={32} className="mx-auto mb-2 opacity-20" />
                        <p className="text-sm">Belum ada data struktur organisasi.</p>
                    </div>
                )}
            </div>

            {/* Info Box */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-start gap-3">
                <Network size={18} className="text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                    <h4 className="font-bold text-blue-800 text-sm">Informasi Urutan</h4>
                    <p className="text-blue-700 text-xs mt-1">Anggota pada urutan pertama akan ditampilkan sebagai pimpinan utama (Dekan) di halaman website. Gunakan tombol panah untuk mengatur urutan.</p>
                </div>
            </div>
        </div>
    );
};

/* ==================== Image Uploader Component ==================== */
interface ImageUploaderProps {
    value: string;
    onChange: (url: string) => void;
    aspectLabel?: string;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ value, onChange, aspectLabel }) => {
    const [mode, setMode] = useState<'upload' | 'url'>('upload');
    const [isDragging, setIsDragging] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const handleFileSelect = (file: File) => {
        if (!file.type.startsWith('image/')) return;

        setIsProcessing(true);

        // Compress image before storing to base64
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new window.Image();
            img.onload = () => {
                const canvas = document.createElement('canvas');
                const MAX_WIDTH = 800;
                const MAX_HEIGHT = 600;
                let width = img.width;
                let height = img.height;

                if (width > MAX_WIDTH) {
                    height = (height * MAX_WIDTH) / width;
                    width = MAX_WIDTH;
                }
                if (height > MAX_HEIGHT) {
                    width = (width * MAX_HEIGHT) / height;
                    height = MAX_HEIGHT;
                }

                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx?.drawImage(img, 0, 0, width, height);

                const compressedUrl = canvas.toDataURL('image/jpeg', 0.7);
                onChange(compressedUrl);
                setIsProcessing(false);
            };
            img.src = e.target?.result as string;
        };
        reader.readAsDataURL(file);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files[0];
        if (file) handleFileSelect(file);
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => setIsDragging(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) handleFileSelect(file);
    };

    const handleRemove = () => {
        onChange('');
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    return (
        <div className="space-y-3">
            {/* Mode Toggle */}
            <div className="flex gap-1 bg-slate-100 rounded-lg p-1 w-fit">
                <button
                    type="button"
                    onClick={() => setMode('upload')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-all ${mode === 'upload' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                        }`}
                >
                    <Upload size={12} /> Upload File
                </button>
                <button
                    type="button"
                    onClick={() => setMode('url')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-all ${mode === 'url' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                        }`}
                >
                    <Link2 size={12} /> URL
                </button>
            </div>

            {mode === 'upload' ? (
                <>
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleInputChange}
                        className="hidden"
                        id={`img-upload-${aspectLabel}`}
                    />

                    {!value ? (
                        <div
                            onDrop={handleDrop}
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onClick={() => fileInputRef.current?.click()}
                            className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${isDragging
                                ? 'border-red-400 bg-red-50'
                                : 'border-gray-200 hover:border-red-300 hover:bg-red-50/50'
                                }`}
                        >
                            {isProcessing ? (
                                <div className="flex flex-col items-center gap-2">
                                    <div className="w-8 h-8 border-2 border-red-300 border-t-red-700 rounded-full animate-spin"></div>
                                    <span className="text-sm text-gray-500">Memproses gambar...</span>
                                </div>
                            ) : (
                                <>
                                    <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                                        <Upload size={24} className="text-red-600" />
                                    </div>
                                    <p className="text-sm font-semibold text-gray-700 mb-1">Klik untuk pilih gambar</p>
                                    <p className="text-xs text-gray-400">atau seret & lepas file di sini</p>
                                    {aspectLabel && (
                                        <p className="text-[10px] text-gray-300 mt-2">Rekomendasi: {aspectLabel}</p>
                                    )}
                                    <p className="text-[10px] text-gray-300 mt-1">JPG, PNG, WebP · Maks 5MB</p>
                                </>
                            )}
                        </div>
                    ) : (
                        <div className="relative group">
                            <img
                                src={value}
                                alt="Preview"
                                className="w-full h-40 rounded-xl object-cover border border-gray-200"
                            />
                            <div className="absolute inset-0 bg-black/40 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                                <button
                                    type="button"
                                    onClick={() => fileInputRef.current?.click()}
                                    className="bg-white text-gray-700 px-3 py-2 rounded-lg text-xs font-bold hover:bg-gray-100 flex items-center gap-1.5 shadow-lg"
                                >
                                    <Upload size={14} /> Ganti
                                </button>
                                <button
                                    type="button"
                                    onClick={handleRemove}
                                    className="bg-red-600 text-white px-3 py-2 rounded-lg text-xs font-bold hover:bg-red-700 flex items-center gap-1.5 shadow-lg"
                                >
                                    <Trash2 size={14} /> Hapus
                                </button>
                            </div>
                        </div>
                    )}
                </>
            ) : (
                <>
                    <input
                        type="text"
                        value={value.startsWith('data:') ? '' : value}
                        onChange={(e) => onChange(e.target.value)}
                        placeholder="https://example.com/image.jpg"
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20"
                    />
                    {value && !value.startsWith('data:') && (
                        <div className="relative group">
                            <img src={value} alt="Preview" className="w-full h-40 rounded-xl object-cover border border-gray-200" />
                            <button
                                type="button"
                                onClick={handleRemove}
                                className="absolute top-2 right-2 bg-red-600 text-white p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <X size={14} />
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default AdminDashboardPage;
