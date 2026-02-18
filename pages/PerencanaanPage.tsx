import React, { useState } from 'react';
import {
    Handshake, Globe, FileSignature, Building2, Users,
    MapPin, Calendar, ExternalLink, ChevronRight, Target,
    TrendingUp, Award, ArrowRight, CheckCircle
} from 'lucide-react';
import PageHeader from '../components/PageHeader';

interface MouItem {
    id: number;
    partner: string;
    country: string;
    type: string;
    scope: string;
    year: string;
    status: string;
    description: string;
    logo: string;
}

const mouData: MouItem[] = [
    {
        id: 1,
        partner: 'Kansas State University',
        country: 'Amerika Serikat',
        type: 'Internasional',
        scope: 'Penelitian & Pengajaran',
        year: '2024-2029',
        status: 'Aktif',
        description: 'Kerjasama dalam bidang komunikasi kesehatan veteriner, pertukaran dosen, dan penelitian bersama.',
        logo: 'https://picsum.photos/id/1/200/200'
    },
    {
        id: 2,
        partner: 'Universitas Gadjah Mada',
        country: 'Indonesia',
        type: 'Nasional',
        scope: 'Pendidikan & Penelitian',
        year: '2023-2028',
        status: 'Aktif',
        description: 'Kerjasama dalam bidang pendidikan pascasarjana, penelitian genetika ternak, dan pengembangan kurikulum.',
        logo: 'https://picsum.photos/id/2/200/200'
    },
    {
        id: 3,
        partner: 'Institut Pertanian Bogor',
        country: 'Indonesia',
        type: 'Nasional',
        scope: 'Penelitian & Pengabdian',
        year: '2023-2028',
        status: 'Aktif',
        description: 'Kerjasama penelitian nutrisi pakan tropis dan program pengabdian masyarakat di kawasan timur Indonesia.',
        logo: 'https://picsum.photos/id/5/200/200'
    },
    {
        id: 4,
        partner: 'Dinas Peternakan Papua Barat',
        country: 'Indonesia',
        type: 'Pemerintah Daerah',
        scope: 'Pengabdian & Pelatihan',
        year: '2024-2027',
        status: 'Aktif',
        description: 'Kerjasama dalam peningkatan kapasitas peternak rakyat, program inseminasi buatan, dan penanganan penyakit hewan.',
        logo: 'https://picsum.photos/id/4/200/200'
    },
    {
        id: 5,
        partner: 'James Cook University',
        country: 'Australia',
        type: 'Internasional',
        scope: 'Penelitian',
        year: '2024-2029',
        status: 'Aktif',
        description: 'Kolaborasi penelitian tropis veteriner dan konservasi ternak endemik di wilayah Melanesia.',
        logo: 'https://picsum.photos/id/8/200/200'
    },
    {
        id: 6,
        partner: 'Balai Penelitian Ternak Ciawi',
        country: 'Indonesia',
        type: 'Lembaga Penelitian',
        scope: 'Penelitian',
        year: '2023-2026',
        status: 'Aktif',
        description: 'Kerjasama dalam penelitian pengembangan teknologi pakan ternak dari sumber daya lokal.',
        logo: 'https://picsum.photos/id/9/200/200'
    },
];

const renstraItems = [
    {
        id: 1,
        title: 'Peningkatan Mutu Pendidikan',
        description: 'Meningkatkan kualitas kurikulum, metode pembelajaran, dan kompetensi lulusan sesuai standar nasional dan internasional.',
        targets: ['Akreditasi Unggul seluruh prodi', 'Kurikulum berbasis KKNI', 'Tracer study 90%'],
        icon: <Award size={32} />,
        color: 'from-red-500 to-red-700'
    },
    {
        id: 2,
        title: 'Peningkatan Riset & Inovasi',
        description: 'Mendorong peningkatan kualitas dan kuantitas penelitian serta publikasi ilmiah bereputasi.',
        targets: ['50 publikasi/tahun', '10 HKI terdaftar', '5 produk inovasi'],
        icon: <TrendingUp size={32} />,
        color: 'from-blue-500 to-blue-700'
    },
    {
        id: 3,
        title: 'Penguatan Kerjasama',
        description: 'Memperluas dan memperdalam jejaring kerjasama dengan berbagai pihak di tingkat nasional dan internasional.',
        targets: ['15 MoU aktif', '5 kerjasama internasional', '10 kerjasama industri'],
        icon: <Globe size={32} />,
        color: 'from-green-500 to-green-700'
    },
    {
        id: 4,
        title: 'Tata Kelola yang Baik',
        description: 'Mewujudkan manajemen kampus yang transparan, akuntabel, dan berorientasi pada pelayanan prima.',
        targets: ['Audit internal rutin', 'SOP semua layanan', 'Digitalisasi administrasi'],
        icon: <Building2 size={32} />,
        color: 'from-purple-500 to-purple-700'
    },
];

const PerencanaanPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'renstra' | 'kerjasama'>('renstra');
    const [filterType, setFilterType] = useState('Semua');

    const filteredMou = filterType === 'Semua'
        ? mouData
        : mouData.filter(m => m.type === filterType);

    const mouTypes = ['Semua', 'Internasional', 'Nasional', 'Pemerintah Daerah', 'Lembaga Penelitian'];

    return (
        <div>
            <PageHeader
                title="Perencanaan & Kerjasama"
                subtitle="Strategi pengembangan dan jejaring kerjasama yang luas"
                breadcrumbs={[{ label: 'Perencanaan & Kerjasama' }]}
                backgroundImage="https://picsum.photos/id/355/1920/600"
            />

            <section className="py-12 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Tab Nav */}
                    <div className="flex flex-wrap gap-3 justify-center mb-12">
                        {[
                            { id: 'renstra' as const, label: 'Rencana Strategis', icon: <Target size={18} /> },
                            { id: 'kerjasama' as const, label: 'Kerjasama & MoU', icon: <Handshake size={18} /> },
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

                    {/* Rencana Strategis */}
                    {activeTab === 'renstra' && (
                        <div className="animate-fade-in">
                            <div className="text-center mb-12">
                                <span className="text-red-700 font-bold uppercase tracking-widest text-sm mb-4 block">Renstra 2024-2029</span>
                                <h2 className="text-4xl font-bold text-gray-900 mb-4">Rencana Strategis</h2>
                                <p className="text-gray-500 max-w-2xl mx-auto">
                                    Empat pilar rencana strategis untuk membawa Fakultas Peternakan UNIPA menuju visi 2029.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                                {renstraItems.map((item, idx) => (
                                    <div
                                        key={item.id}
                                        className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow animate-fade-in-up"
                                        style={{ animationDelay: `${idx * 150}ms` }}
                                    >
                                        <div className={`bg-gradient-to-br ${item.color} p-6 text-white flex items-center gap-4`}>
                                            <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">{item.icon}</div>
                                            <h3 className="text-xl font-bold">{item.title}</h3>
                                        </div>
                                        <div className="p-6">
                                            <p className="text-gray-600 text-sm mb-6 leading-relaxed">{item.description}</p>
                                            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Target Capaian:</h4>
                                            <div className="space-y-2">
                                                {item.targets.map((target, i) => (
                                                    <div key={i} className="flex items-center gap-3 bg-slate-50 rounded-lg p-3">
                                                        <CheckCircle size={16} className="text-green-500 flex-shrink-0" />
                                                        <span className="text-gray-700 text-sm">{target}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Timeline Roadmap */}
                            <div className="bg-gradient-to-br from-red-800 to-red-900 rounded-3xl p-10 text-white shadow-2xl relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                                <h3 className="text-2xl font-bold mb-8 text-center">Roadmap 2024-2029</h3>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    {[
                                        { phase: 'Fase 1', period: '2024-2025', focus: 'Konsolidasi & Penguatan Dasar', items: ['Audit internal', 'Revisi kurikulum', 'Pemetaan SDM'] },
                                        { phase: 'Fase 2', period: '2026-2027', focus: 'Akselerasi & Pengembangan', items: ['Ekspansi kerjasama', 'Peningkatan riset', 'Digitalisasi layanan'] },
                                        { phase: 'Fase 3', period: '2028-2029', focus: 'Akreditasi & Pengakuan', items: ['Re-akreditasi unggul', 'Reputasi nasional', 'Publikasi internasional'] },
                                    ].map((phase, idx) => (
                                        <div key={idx} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                                            <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">{phase.phase}</span>
                                            <h4 className="text-lg font-bold mt-4 mb-1">{phase.period}</h4>
                                            <p className="text-white/70 text-sm mb-4">{phase.focus}</p>
                                            <div className="space-y-2">
                                                {phase.items.map((item, i) => (
                                                    <div key={i} className="flex items-center gap-2 text-white/80 text-sm">
                                                        <ChevronRight size={14} /> {item}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Kerjasama */}
                    {activeTab === 'kerjasama' && (
                        <div className="animate-fade-in">
                            {/* Stats */}
                            <div className="bg-gradient-to-r from-red-800 to-red-900 rounded-3xl p-8 mb-12 grid grid-cols-2 md:grid-cols-4 gap-6 text-white shadow-xl">
                                {[
                                    { value: '10+', label: 'MoU Aktif', icon: <FileSignature size={24} /> },
                                    { value: '5', label: 'Kerjasama Internasional', icon: <Globe size={24} /> },
                                    { value: '3', label: 'Kerjasama Pemerintah', icon: <Building2 size={24} /> },
                                    { value: '15+', label: 'Mitra Institusi', icon: <Users size={24} /> },
                                ].map((stat, idx) => (
                                    <div key={idx} className="text-center">
                                        <div className="text-white/60 mb-2 flex justify-center">{stat.icon}</div>
                                        <div className="text-3xl font-bold mb-1">{stat.value}</div>
                                        <div className="text-red-200 text-sm font-medium">{stat.label}</div>
                                    </div>
                                ))}
                            </div>

                            {/* Filter */}
                            <div className="flex flex-wrap gap-3 justify-center mb-8">
                                {mouTypes.map(type => (
                                    <button
                                        key={type}
                                        onClick={() => setFilterType(type)}
                                        className={`px-5 py-2 rounded-lg text-xs font-bold transition-all ${filterType === type
                                                ? 'bg-red-800 text-white'
                                                : 'bg-white text-gray-500 hover:bg-red-50 shadow-sm'
                                            }`}
                                    >
                                        {type}
                                    </button>
                                ))}
                            </div>

                            {/* MoU List */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredMou.map((mou, idx) => (
                                    <div
                                        key={mou.id}
                                        className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all group animate-fade-in-up"
                                        style={{ animationDelay: `${idx * 100}ms` }}
                                    >
                                        <div className="flex items-center gap-4 mb-4">
                                            <img src={mou.logo} alt={mou.partner} className="w-14 h-14 rounded-xl object-cover border border-gray-100 shadow-sm" />
                                            <div>
                                                <h3 className="font-bold text-gray-900 text-sm group-hover:text-red-800 transition-colors leading-tight">{mou.partner}</h3>
                                                <span className="text-gray-400 text-xs flex items-center gap-1"><MapPin size={10} /> {mou.country}</span>
                                            </div>
                                        </div>

                                        <p className="text-gray-500 text-sm mb-4 leading-relaxed line-clamp-2">{mou.description}</p>

                                        <div className="space-y-2 mb-4">
                                            <div className="flex justify-between items-center">
                                                <span className="text-gray-400 text-xs">Jenis</span>
                                                <span className={`text-xs font-bold px-2 py-0.5 rounded ${mou.type === 'Internasional' ? 'bg-blue-100 text-blue-700' :
                                                        mou.type === 'Nasional' ? 'bg-green-100 text-green-700' :
                                                            mou.type === 'Pemerintah Daerah' ? 'bg-orange-100 text-orange-700' :
                                                                'bg-purple-100 text-purple-700'
                                                    }`}>{mou.type}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="text-gray-400 text-xs">Lingkup</span>
                                                <span className="text-gray-600 text-xs font-medium">{mou.scope}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="text-gray-400 text-xs">Periode</span>
                                                <span className="text-gray-600 text-xs font-medium">{mou.year}</span>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                            <span className="text-xs font-bold text-green-600 flex items-center gap-1">
                                                <span className="w-2 h-2 bg-green-500 rounded-full inline-block"></span>
                                                {mou.status}
                                            </span>
                                            <button className="text-red-800 text-xs font-bold hover:underline flex items-center gap-1">
                                                Detail <ArrowRight size={12} />
                                            </button>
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

export default PerencanaanPage;
