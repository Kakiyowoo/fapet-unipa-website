import React, { useState } from 'react';
import {
    FlaskConical, BookOpenCheck, Microscope, Building,
    Wifi, Monitor, Trees, Warehouse, Camera, MapPin,
    ChevronRight, Maximize2
} from 'lucide-react';
import PageHeader from '../components/PageHeader';

interface Facility {
    id: string;
    name: string;
    category: string;
    description: string;
    features: string[];
    imageUrl: string;
    icon: React.ReactNode;
}

const facilities: Facility[] = [
    {
        id: 'lab-terpadu',
        name: 'Laboratorium Terpadu',
        category: 'Laboratorium',
        description: 'Laboratorium terpadu yang dilengkapi peralatan modern untuk mendukung kegiatan praktikum dan penelitian mahasiswa di bidang peternakan.',
        features: ['Peralatan Analisis Pakan', 'Inkubator Otomatis', 'Mikroskop Digital', 'Spektrofotometer'],
        imageUrl: 'https://picsum.photos/id/3/800/500',
        icon: <FlaskConical size={28} />
    },
    {
        id: 'lab-keswan',
        name: 'Laboratorium Kesehatan Hewan',
        category: 'Laboratorium',
        description: 'Lab khusus untuk praktek diagnosa penyakit hewan, pemeriksaan spesimen, dan kegiatan inseminasi buatan.',
        features: ['Ruang Operasi Minor', 'Bank Semen', 'Alat Diagnosa', 'Cold Storage'],
        imageUrl: 'https://picsum.photos/id/117/800/500',
        icon: <Microscope size={28} />
    },
    {
        id: 'lab-nutrisi',
        name: 'Laboratorium Nutrisi Pakan',
        category: 'Laboratorium',
        description: 'Laboratorium analisis kandungan nutrisi pakan dan formulasi ransum ternak menggunakan teknologi terkini.',
        features: ['Analisis Proksimat', 'Kalorimeter Bom', 'NIR Spectroscopy', 'Mesin Penggiling Pakan'],
        imageUrl: 'https://picsum.photos/id/120/800/500',
        icon: <FlaskConical size={28} />
    },
    {
        id: 'kandang-sapi',
        name: 'Kandang Praktek Ternak Besar',
        category: 'Kandang Praktek',
        description: 'Kandang modern untuk ternak besar (sapi, kerbau) yang digunakan untuk kegiatan praktek mahasiswa dan penelitian.',
        features: ['Kapasitas 20 Ekor', 'Tempat Pakan Otomatis', 'Sistem Sanitasi', 'Area Handling'],
        imageUrl: 'https://picsum.photos/id/200/800/500',
        icon: <Warehouse size={28} />
    },
    {
        id: 'kandang-unggas',
        name: 'Kandang Praktek Unggas',
        category: 'Kandang Praktek',
        description: 'Fasilitas kandang unggas dengan sistem open dan closed house untuk praktek budidaya ayam broiler dan layer.',
        features: ['Closed House System', 'Hatchery', 'Feedmill Mini', 'Recording Room'],
        imageUrl: 'https://picsum.photos/id/152/800/500',
        icon: <Warehouse size={28} />
    },
    {
        id: 'perpustakaan',
        name: 'Ruang Baca & Perpustakaan',
        category: 'Fasilitas Umum',
        description: 'Perpustakaan fakultas dengan koleksi buku, jurnal, dan akses database digital untuk mendukung kegiatan akademik.',
        features: ['5000+ Koleksi Buku', 'Akses E-Journal', 'Ruang Diskusi', 'WiFi Zone'],
        imageUrl: 'https://picsum.photos/id/168/800/500',
        icon: <BookOpenCheck size={28} />
    },
    {
        id: 'ruang-kuliah',
        name: 'Ruang Kuliah Multimedia',
        category: 'Fasilitas Umum',
        description: 'Ruang kuliah modern yang dilengkapi proyektor, sound system, dan koneksi internet untuk mendukung pembelajaran.',
        features: ['LCD Projector', 'Sound System', 'AC Central', 'Kapasitas 60-100'],
        imageUrl: 'https://picsum.photos/id/60/800/500',
        icon: <Monitor size={28} />
    },
    {
        id: 'kebun-hijauan',
        name: 'Kebun Hijauan Pakan Ternak',
        category: 'Area Lapangan',
        description: 'Area budidaya hijauan pakan ternak yang digunakan untuk penelitian dan penyediaan pakan bagi ternak praktek.',
        features: ['Lahan 5 Hektar', 'Rumput Gajah', 'Leguminosa', 'Sistem Irigasi'],
        imageUrl: 'https://picsum.photos/id/146/800/500',
        icon: <Trees size={28} />
    },
];

const categories = ['Semua', 'Laboratorium', 'Kandang Praktek', 'Fasilitas Umum', 'Area Lapangan'];

const FasilitasPage: React.FC = () => {
    const [activeCategory, setActiveCategory] = useState('Semua');
    const [selectedFacility, setSelectedFacility] = useState<Facility | null>(null);

    const filteredFacilities = activeCategory === 'Semua'
        ? facilities
        : facilities.filter(f => f.category === activeCategory);

    return (
        <div>
            <PageHeader
                title="Fasilitas"
                subtitle="Fasilitas modern untuk mendukung kegiatan pembelajaran dan penelitian"
                breadcrumbs={[{ label: 'Fasilitas' }]}
                backgroundImage="https://picsum.photos/id/260/1920/600"
            />

            <section className="py-12 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Category Filter */}
                    <div className="flex flex-wrap gap-3 justify-center mb-12">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => { setActiveCategory(cat); setSelectedFacility(null); }}
                                className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all ${activeCategory === cat
                                        ? 'bg-red-800 text-white shadow-lg shadow-red-800/30'
                                        : 'bg-white text-gray-600 hover:bg-red-50 shadow-md'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Stats Banner */}
                    <div className="bg-gradient-to-r from-red-800 to-red-900 rounded-3xl p-8 mb-12 grid grid-cols-2 md:grid-cols-4 gap-6 text-white shadow-xl">
                        {[
                            { value: '3', label: 'Laboratorium', icon: <FlaskConical size={24} /> },
                            { value: '2', label: 'Kandang Praktek', icon: <Warehouse size={24} /> },
                            { value: '2', label: 'Fasilitas Umum', icon: <Building size={24} /> },
                            { value: '5 Ha', label: 'Area Lapangan', icon: <Trees size={24} /> },
                        ].map((stat, idx) => (
                            <div key={idx} className="text-center">
                                <div className="text-white/60 mb-2 flex justify-center">{stat.icon}</div>
                                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                                <div className="text-red-200 text-sm font-medium">{stat.label}</div>
                            </div>
                        ))}
                    </div>

                    {/* Facility Detail Modal */}
                    {selectedFacility && (
                        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setSelectedFacility(null)}>
                            <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-scale-in" onClick={(e) => e.stopPropagation()}>
                                <div className="relative h-64 md:h-80">
                                    <img src={selectedFacility.imageUrl} alt={selectedFacility.name} className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                                    <button
                                        onClick={() => setSelectedFacility(null)}
                                        className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/40 transition-colors"
                                    >
                                        ✕
                                    </button>
                                    <div className="absolute bottom-6 left-6">
                                        <span className="bg-red-800 text-white text-xs font-bold px-3 py-1 rounded-full mb-2 inline-block">{selectedFacility.category}</span>
                                        <h2 className="text-2xl md:text-3xl font-bold text-white">{selectedFacility.name}</h2>
                                    </div>
                                </div>
                                <div className="p-8">
                                    <p className="text-gray-600 leading-relaxed mb-8">{selectedFacility.description}</p>
                                    <h3 className="font-bold text-gray-900 mb-4">Fitur Utama:</h3>
                                    <div className="grid grid-cols-2 gap-3">
                                        {selectedFacility.features.map((feat, i) => (
                                            <div key={i} className="flex items-center gap-3 bg-green-50 rounded-xl p-4">
                                                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                                <span className="text-gray-700 text-sm font-medium">{feat}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Facility Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredFacilities.map((facility, idx) => (
                            <div
                                key={facility.id}
                                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all group cursor-pointer border border-gray-100 animate-fade-in-up"
                                style={{ animationDelay: `${idx * 100}ms` }}
                                onClick={() => setSelectedFacility(facility)}
                            >
                                <div className="relative h-52 overflow-hidden">
                                    <img src={facility.imageUrl} alt={facility.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                                        <span className="text-white font-semibold text-sm flex items-center gap-1">
                                            <Maximize2 size={14} /> Lihat Detail
                                        </span>
                                    </div>
                                    <div className="absolute top-4 left-4">
                                        <span className="bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-bold px-3 py-1 rounded-full shadow">
                                            {facility.category}
                                        </span>
                                    </div>
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="bg-red-100 text-red-800 p-2 rounded-xl">{facility.icon}</div>
                                        <h3 className="text-lg font-bold text-gray-900">{facility.name}</h3>
                                    </div>
                                    <p className="text-gray-500 text-sm mb-4 line-clamp-2 leading-relaxed">{facility.description}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {facility.features.slice(0, 3).map((f, i) => (
                                            <span key={i} className="bg-slate-100 text-gray-600 text-xs px-3 py-1 rounded-full font-medium">{f}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default FasilitasPage;
