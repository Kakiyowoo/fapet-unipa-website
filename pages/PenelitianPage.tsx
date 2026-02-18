import React, { useState } from 'react';
import {
    BookOpen, Users, ExternalLink, Search, FileText,
    Globe, Award, ArrowRight, TrendingUp, Calendar,
    Microscope, Heart, ChevronRight, Download
} from 'lucide-react';
import PageHeader from '../components/PageHeader';

interface ResearchProject {
    id: number;
    title: string;
    researcher: string;
    year: string;
    category: string;
    status: string;
    description: string;
    funding: string;
}

interface PengabdianProject {
    id: number;
    title: string;
    team: string;
    location: string;
    year: string;
    description: string;
    imageUrl: string;
}

const researchProjects: ResearchProject[] = [
    {
        id: 1,
        title: 'Studi Genetik Sapi Bali di Papua Barat: Karakterisasi Molekuler dan Potensi Pengembangan',
        researcher: 'Prof. Dr. Ir. Alexander Yaku, M.Si.',
        year: '2025',
        category: 'Genetika Ternak',
        status: 'Berlangsung',
        description: 'Penelitian komprehensif mengenai karakterisasi genetik sapi Bali di wilayah Papua Barat menggunakan teknik molekuler modern.',
        funding: 'Kemendikbudristek'
    },
    {
        id: 2,
        title: 'Pemanfaatan Limbah Sagu Sebagai Pakan Alternatif Ternak Ruminansia',
        researcher: 'Dr. Lukas Yohannes Sonbait, S.Pt., M.Si.',
        year: '2025',
        category: 'Nutrisi Pakan',
        status: 'Berlangsung',
        description: 'Mengeksplorasi potensi limbah industri sagu sebagai sumber pakan alternatif yang ekonomis untuk ternak ruminansia.',
        funding: 'DIPA UNIPA'
    },
    {
        id: 3,
        title: 'Prevalensi Penyakit Parasit pada Ternak Kambing di Peternakan Rakyat Manokwari',
        researcher: 'drh. Priyo Sambodo, M.Vet.',
        year: '2024',
        category: 'Kesehatan Hewan',
        status: 'Selesai',
        description: 'Survei epidemiologi penyakit parasit pada kambing di peternakan rakyat sekitar Manokwari.',
        funding: 'DIPA UNIPA'
    },
    {
        id: 4,
        title: 'Pengembangan Teknologi Fermentasi Pakan Lokal untuk Ternak Babi',
        researcher: 'Dr. Ir. Martha Kayadoe, M.Si.',
        year: '2024',
        category: 'Teknologi Pakan',
        status: 'Selesai',
        description: 'Inovasi teknologi fermentasi bahan pakan lokal Papua untuk meningkatkan nilai nutrisi pakan ternak babi.',
        funding: 'Hibah Penelitian Dasar'
    },
    {
        id: 5,
        title: 'Sistem Manajemen Kesehatan Ternak Terpadu untuk Peternakan Rakyat',
        researcher: 'Dr. Ir. Deny A. Iyai, M.Sc.',
        year: '2025',
        category: 'Manajemen Ternak',
        status: 'Berlangsung',
        description: 'Pengembangan model manajemen kesehatan ternak terpadu yang aplikatif untuk peternak rakyat di Papua Barat.',
        funding: 'Kemendikbudristek'
    },
    {
        id: 6,
        title: 'Karakterisasi Ayam Kampung Papua dan Strategi Pengembangannya',
        researcher: 'Dr. Ir. Bernadeth Watts, M.Si.',
        year: '2024',
        category: 'Genetika Ternak',
        status: 'Selesai',
        description: 'Karakterisasi fenotipik dan genotipik ayam kampung Papua sebagai plasma nutfah lokal yang perlu dilestarikan.',
        funding: 'DIPA UNIPA'
    },
];

const pengabdianProjects: PengabdianProject[] = [
    {
        id: 1,
        title: 'Pelatihan Pembuatan Pakan Ternak dari Limbah Lokal bagi Peternak Manokwari',
        team: 'Tim Pengabdian Nutrisi Pakan',
        location: 'Distrik Manokwari Timur',
        year: '2025',
        description: 'Memberikan pelatihan pembuatan pakan ternak berkualitas dari bahan-bahan lokal yang mudah diperoleh.',
        imageUrl: 'https://picsum.photos/id/239/800/500'
    },
    {
        id: 2,
        title: 'Penyuluhan Kesehatan Hewan dan Vaksinasi Ternak Masyarakat',
        team: 'Tim Pengabdian Kesehatan Hewan',
        location: 'Distrik Warmare',
        year: '2025',
        description: 'Melakukan penyuluhan kesehatan hewan dan vaksinasi gratis untuk ternak milik masyarakat.',
        imageUrl: 'https://picsum.photos/id/237/800/500'
    },
    {
        id: 3,
        title: 'Pendampingan Manajemen Peternakan Sapi Rakyat',
        team: 'Tim Pengabdian Produksi Ternak',
        location: 'Distrik Prafi',
        year: '2024',
        description: 'Pendampingan teknis bagi kelompok peternak sapi dalam manajemen pemeliharaan dan reproduksi.',
        imageUrl: 'https://picsum.photos/id/240/800/500'
    },
    {
        id: 4,
        title: 'Workshop Pengolahan Susu dan Produk Dairy untuk UMKM',
        team: 'Tim Pengabdian Teknologi Hasil',
        location: 'Kota Manokwari',
        year: '2024',
        description: 'Workshop pembuatan produk olahan susu (yogurt, keju) untuk UMKM lokal.',
        imageUrl: 'https://picsum.photos/id/225/800/500'
    },
];

const researchCategories = ['Semua', 'Genetika Ternak', 'Nutrisi Pakan', 'Kesehatan Hewan', 'Teknologi Pakan', 'Manajemen Ternak'];

const PenelitianPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'penelitian' | 'jurnal' | 'pengabdian'>('penelitian');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('Semua');

    const filteredResearch = researchProjects.filter(p => {
        const matchCategory = selectedCategory === 'Semua' || p.category === selectedCategory;
        const matchSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.researcher.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCategory && matchSearch;
    });

    return (
        <div>
            <PageHeader
                title="Penelitian & Pengabdian"
                subtitle="Inovasi penelitian dan kontribusi nyata untuk masyarakat"
                breadcrumbs={[{ label: 'Penelitian & Pengabdian' }]}
                backgroundImage="https://picsum.photos/id/366/1920/600"
            />

            <section className="py-12 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Tab Navigation */}
                    <div className="flex flex-wrap gap-3 justify-center mb-12">
                        {[
                            { id: 'penelitian' as const, label: 'Penelitian', icon: <Microscope size={18} /> },
                            { id: 'jurnal' as const, label: 'Portal Jurnal', icon: <BookOpen size={18} /> },
                            { id: 'pengabdian' as const, label: 'Pengabdian Masyarakat', icon: <Heart size={18} /> },
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm transition-all ${activeTab === tab.id
                                        ? 'bg-red-800 text-white shadow-lg shadow-red-800/30 scale-105'
                                        : 'bg-white text-gray-600 hover:bg-red-50 shadow-md'
                                    }`}
                            >
                                {tab.icon}
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Penelitian View */}
                    {activeTab === 'penelitian' && (
                        <div className="animate-fade-in">
                            {/* Stats */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
                                {[
                                    { value: '50+', label: 'Penelitian Aktif', icon: <Microscope size={24} /> },
                                    { value: '120+', label: 'Publikasi', icon: <FileText size={24} /> },
                                    { value: '30+', label: 'Kerjasama', icon: <Globe size={24} /> },
                                    { value: '15+', label: 'Hibah Aktif', icon: <Award size={24} /> },
                                ].map((stat, idx) => (
                                    <div key={idx} className="bg-white rounded-2xl p-6 text-center shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                                        <div className="text-red-800 mb-2 flex justify-center">{stat.icon}</div>
                                        <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                                        <div className="text-gray-500 text-xs font-medium">{stat.label}</div>
                                    </div>
                                ))}
                            </div>

                            {/* Search and Filter */}
                            <div className="flex flex-col md:flex-row gap-4 mb-8">
                                <div className="relative flex-grow">
                                    <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Cari penelitian atau peneliti..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-800/20 focus:border-red-800 text-sm shadow-sm"
                                    />
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {researchCategories.map(cat => (
                                        <button
                                            key={cat}
                                            onClick={() => setSelectedCategory(cat)}
                                            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${selectedCategory === cat
                                                    ? 'bg-red-800 text-white'
                                                    : 'bg-white text-gray-500 hover:bg-red-50'
                                                }`}
                                        >
                                            {cat}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Research List */}
                            <div className="space-y-4">
                                {filteredResearch.map((project, idx) => (
                                    <div
                                        key={project.id}
                                        className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all group animate-fade-in-up"
                                        style={{ animationDelay: `${idx * 100}ms` }}
                                    >
                                        <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                                            <div className="flex-grow">
                                                <div className="flex flex-wrap items-center gap-2 mb-3">
                                                    <span className="bg-red-100 text-red-800 text-xs font-bold px-3 py-1 rounded-full">{project.category}</span>
                                                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${project.status === 'Berlangsung'
                                                            ? 'bg-green-100 text-green-700'
                                                            : 'bg-gray-100 text-gray-600'
                                                        }`}>
                                                        {project.status}
                                                    </span>
                                                    <span className="text-gray-400 text-xs">{project.year}</span>
                                                </div>
                                                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-red-800 transition-colors">{project.title}</h3>
                                                <p className="text-gray-500 text-sm mb-3 leading-relaxed">{project.description}</p>
                                                <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400">
                                                    <span className="flex items-center gap-1"><Users size={12} /> {project.researcher}</span>
                                                    <span className="flex items-center gap-1"><Award size={12} /> {project.funding}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                {filteredResearch.length === 0 && (
                                    <div className="text-center py-12 text-gray-400">
                                        <Search size={48} className="mx-auto mb-4 opacity-20" />
                                        <p>Tidak ada penelitian yang ditemukan.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Jurnal View */}
                    {activeTab === 'jurnal' && (
                        <div className="animate-fade-in max-w-4xl mx-auto">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {[
                                    {
                                        name: 'JIPVET',
                                        fullname: 'Jurnal Ilmu Peternakan dan Veteriner Tropis',
                                        description: 'Jurnal ilmiah yang mempublikasikan artikel penelitian di bidang peternakan dan veteriner tropis. Terbit 2 kali setahun.',
                                        issn: '2614-0090',
                                        frequency: '2x / Tahun',
                                        indexed: ['SINTA 4', 'Google Scholar', 'DOAJ', 'Garuda'],
                                        color: 'from-red-700 to-red-900',
                                        imageUrl: 'https://picsum.photos/id/111/600/400'
                                    },
                                    {
                                        name: 'IGKOJEI',
                                        fullname: 'Inovasi Guna Kesejahteraan Masyarakat',
                                        description: 'Jurnal pengabdian masyarakat yang memuat artikel tentang inovasi dan kontribusi nyata untuk kesejahteraan masyarakat.',
                                        issn: '2721-5091',
                                        frequency: '2x / Tahun',
                                        indexed: ['SINTA 5', 'Google Scholar', 'Garuda'],
                                        color: 'from-blue-700 to-blue-900',
                                        imageUrl: 'https://picsum.photos/id/160/600/400'
                                    }
                                ].map((journal, idx) => (
                                    <div key={idx} className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 hover:shadow-2xl transition-shadow animate-fade-in-up" style={{ animationDelay: `${idx * 200}ms` }}>
                                        <div className={`bg-gradient-to-br ${journal.color} p-8 text-white relative overflow-hidden`}>
                                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                                            <h3 className="text-3xl font-bold mb-1">{journal.name}</h3>
                                            <p className="text-white/70 text-xs font-medium uppercase tracking-wider">{journal.fullname}</p>
                                        </div>
                                        <div className="p-8">
                                            <p className="text-gray-600 text-sm mb-6 leading-relaxed">{journal.description}</p>

                                            <div className="space-y-3 mb-6">
                                                <div className="flex justify-between items-center bg-slate-50 rounded-lg p-3">
                                                    <span className="text-gray-500 text-xs font-medium">ISSN</span>
                                                    <span className="font-bold text-gray-900 text-sm">{journal.issn}</span>
                                                </div>
                                                <div className="flex justify-between items-center bg-slate-50 rounded-lg p-3">
                                                    <span className="text-gray-500 text-xs font-medium">Frekuensi</span>
                                                    <span className="font-bold text-gray-900 text-sm">{journal.frequency}</span>
                                                </div>
                                            </div>

                                            <div className="mb-6">
                                                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Terindeks di:</h4>
                                                <div className="flex flex-wrap gap-2">
                                                    {journal.indexed.map((idx_name, i) => (
                                                        <span key={i} className="bg-green-50 text-green-700 text-xs font-bold px-3 py-1 rounded-full">{idx_name}</span>
                                                    ))}
                                                </div>
                                            </div>

                                            <button className="w-full py-3 rounded-xl bg-red-800 text-white font-bold text-sm hover:bg-red-900 transition-colors flex items-center justify-center gap-2">
                                                <ExternalLink size={16} /> Kunjungi Portal Jurnal
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Pengabdian View */}
                    {activeTab === 'pengabdian' && (
                        <div className="animate-fade-in">
                            <div className="text-center mb-12">
                                <h2 className="text-3xl font-bold text-gray-900 mb-4">Pengabdian kepada Masyarakat</h2>
                                <p className="text-gray-500 max-w-2xl mx-auto">Program pengabdian yang memberikan dampak nyata bagi masyarakat Papua Barat</p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {pengabdianProjects.map((project, idx) => (
                                    <div
                                        key={project.id}
                                        className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-gray-100 group animate-fade-in-up"
                                        style={{ animationDelay: `${idx * 150}ms` }}
                                    >
                                        <div className="relative h-52 overflow-hidden">
                                            <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                            <div className="absolute bottom-4 left-4 flex items-center gap-2">
                                                <span className="bg-white/20 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                                                    <Calendar size={12} /> {project.year}
                                                </span>
                                                <span className="bg-white/20 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                                                    <MapPin size={12} /> {project.location}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="p-6">
                                            <h3 className="text-lg font-bold text-gray-900 mb-2 leading-tight group-hover:text-red-800 transition-colors">{project.title}</h3>
                                            <p className="text-gray-500 text-sm mb-4 leading-relaxed">{project.description}</p>
                                            <div className="flex items-center gap-2 text-gray-400 text-xs">
                                                <Users size={14} />
                                                <span>{project.team}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default PenelitianPage;
