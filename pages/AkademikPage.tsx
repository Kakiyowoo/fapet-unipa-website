import React, { useState } from 'react';
import {
    GraduationCap, Heart, Leaf, BookOpen, Clock, Award,
    Users, Target, CheckCircle2, ArrowRight, Calendar,
    FileText, Download
} from 'lucide-react';
import PageHeader from '../components/PageHeader';

interface ProdiDetail {
    id: string;
    title: string;
    accreditation: string;
    icon: React.ReactNode;
    color: string;
    description: string;
    gelar: string;
    durasi: string;
    sks: string;
    kapasitas: string;
    prospekKerja: string[];
    mataKuliahUnggulan: string[];
    kompetensi: string[];
}

const prodiData: ProdiDetail[] = [
    {
        id: 'peternakan',
        title: 'S1 Peternakan',
        accreditation: 'B',
        icon: <GraduationCap size={48} strokeWidth={1.5} />,
        color: 'from-red-700 to-red-900',
        description: 'Program studi yang mempelajari seluruh aspek peternakan dari produksi, manajemen, hingga pengolahan hasil ternak. Menghasilkan sarjana peternakan yang siap bersaing di tingkat nasional maupun internasional.',
        gelar: 'S.Pt. (Sarjana Peternakan)',
        durasi: '4 Tahun (8 Semester)',
        sks: '144 SKS',
        kapasitas: '80 Mahasiswa/Angkatan',
        prospekKerja: [
            'Manajer Peternakan',
            'Konsultan Peternakan',
            'Peneliti Bidang Peternakan',
            'Wirausaha Bidang Peternakan',
            'Tenaga Ahli Dinas Peternakan',
            'Dosen/Pengajar'
        ],
        mataKuliahUnggulan: [
            'Ilmu Produksi Ternak Ruminansia',
            'Ilmu Produksi Ternak Unggas',
            'Manajemen Agribisnis Peternakan',
            'Teknologi Pengolahan Hasil Ternak',
            'Ilmu Reproduksi Ternak',
            'Nutrisi dan Makanan Ternak'
        ],
        kompetensi: [
            'Menguasai ilmu dan teknologi produksi ternak',
            'Mampu mengelola usaha peternakan secara profesional',
            'Terampil dalam pengolahan hasil ternak',
            'Mampu melakukan penelitian di bidang peternakan'
        ]
    },
    {
        id: 'kesehatan-hewan',
        title: 'D3 Kesehatan Hewan',
        accreditation: 'B',
        icon: <Heart size={48} strokeWidth={1.5} />,
        color: 'from-rose-600 to-rose-800',
        description: 'Program diploma yang menyiapkan tenaga ahli madya dalam kesehatan dan kesejahteraan hewan. Fokus pada penanganan kesehatan hewan ternak dan penyakit zoonosis di wilayah Papua.',
        gelar: 'A.Md. (Ahli Madya)',
        durasi: '3 Tahun (6 Semester)',
        sks: '108 SKS',
        kapasitas: '40 Mahasiswa/Angkatan',
        prospekKerja: [
            'Paramedis Veteriner',
            'Asisten Dokter Hewan',
            'Tenaga Teknis Keswan',
            'Inseminator',
            'Tenaga Lab Kesehatan Hewan',
            'Wirausaha Klinik Hewan'
        ],
        mataKuliahUnggulan: [
            'Anatomi dan Fisiologi Hewan',
            'Parasitologi Veteriner',
            'Farmakologi dan Toksikologi',
            'Inseminasi Buatan',
            'Penyakit Hewan Menular',
            'Bedah dan Kebidanan Veteriner'
        ],
        kompetensi: [
            'Terampil dalam penanganan kesehatan hewan',
            'Mampu melakukan pemeriksaan laboratorium',
            'Menguasai teknik inseminasi buatan',
            'Mampu mengenali dan menangani penyakit hewan'
        ]
    },
    {
        id: 'nutrisi-pakan',
        title: 'S1 Nutrisi dan Teknologi Pakan',
        accreditation: 'B',
        icon: <Leaf size={48} strokeWidth={1.5} />,
        color: 'from-emerald-600 to-emerald-800',
        description: 'Program studi yang fokus pada ilmu nutrisi ternak dan teknologi pengolahan pakan. Memanfaatkan sumber daya lokal Papua untuk pengembangan pakan ternak berkualitas.',
        gelar: 'S.Pt. (Sarjana Peternakan)',
        durasi: '4 Tahun (8 Semester)',
        sks: '144 SKS',
        kapasitas: '60 Mahasiswa/Angkatan',
        prospekKerja: [
            'Ahli Nutrisi Ternak',
            'Manajer Pabrik Pakan',
            'Peneliti Pakan Ternak',
            'Konsultan Nutrisi Ternak',
            'Quality Control Pakan',
            'Wirausaha Industri Pakan'
        ],
        mataKuliahUnggulan: [
            'Biokimia Nutrisi',
            'Teknologi Pakan Ternak',
            'Formulasi Ransum',
            'Analisis Bahan Pakan',
            'Nutrisi Ternak Ruminansia',
            'Nutrisi Ternak Non Ruminansia'
        ],
        kompetensi: [
            'Menguasai prinsip nutrisi dan metabolisme ternak',
            'Mampu memformulasikan ransum yang efisien',
            'Terampil mengoperasikan mesin pengolahan pakan',
            'Mampu melakukan analisis kualitas pakan'
        ]
    }
];

const kalenderData = [
    { bulan: 'Januari', kegiatan: 'Perkuliahan Semester Ganjil (Lanjutan)', color: 'bg-blue-500' },
    { bulan: 'Februari', kegiatan: 'Ujian Akhir Semester Ganjil', color: 'bg-red-500' },
    { bulan: 'Maret', kegiatan: 'Registrasi Semester Genap', color: 'bg-green-500' },
    { bulan: 'April', kegiatan: 'Perkuliahan Semester Genap', color: 'bg-blue-500' },
    { bulan: 'Mei', kegiatan: 'Ujian Tengah Semester Genap', color: 'bg-yellow-500' },
    { bulan: 'Juni', kegiatan: 'Perkuliahan Semester Genap (Lanjutan)', color: 'bg-blue-500' },
    { bulan: 'Juli', kegiatan: 'Ujian Akhir Semester Genap', color: 'bg-red-500' },
    { bulan: 'Agustus', kegiatan: 'KKN & Magang Industri', color: 'bg-purple-500' },
    { bulan: 'September', kegiatan: 'Registrasi Semester Ganjil Baru', color: 'bg-green-500' },
    { bulan: 'Oktober', kegiatan: 'Perkuliahan Semester Ganjil', color: 'bg-blue-500' },
    { bulan: 'November', kegiatan: 'Ujian Tengah Semester Ganjil', color: 'bg-yellow-500' },
    { bulan: 'Desember', kegiatan: 'Wisuda & Yudisium', color: 'bg-orange-500' },
];

const AkademikPage: React.FC = () => {
    const [selectedProdi, setSelectedProdi] = useState<string | null>(null);
    const [activeView, setActiveView] = useState<'prodi' | 'kalender'>('prodi');

    const activeProdi = prodiData.find(p => p.id === selectedProdi);

    return (
        <div>
            <PageHeader
                title="Akademik"
                subtitle="Program studi unggulan dan informasi akademik"
                breadcrumbs={[{ label: 'Akademik' }]}
                backgroundImage="https://picsum.photos/id/24/1920/600"
            />

            {/* Toggle View */}
            <section className="py-12 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-center gap-4 mb-12">
                        <button
                            onClick={() => { setActiveView('prodi'); setSelectedProdi(null); }}
                            className={`flex items-center gap-2 px-8 py-3 rounded-full font-semibold text-sm transition-all ${activeView === 'prodi'
                                    ? 'bg-red-800 text-white shadow-lg shadow-red-800/30'
                                    : 'bg-white text-gray-600 hover:bg-red-50 shadow-md'
                                }`}
                        >
                            <GraduationCap size={18} />
                            Program Studi
                        </button>
                        <button
                            onClick={() => setActiveView('kalender')}
                            className={`flex items-center gap-2 px-8 py-3 rounded-full font-semibold text-sm transition-all ${activeView === 'kalender'
                                    ? 'bg-red-800 text-white shadow-lg shadow-red-800/30'
                                    : 'bg-white text-gray-600 hover:bg-red-50 shadow-md'
                                }`}
                        >
                            <Calendar size={18} />
                            Kalender Akademik
                        </button>
                    </div>

                    {activeView === 'prodi' && !selectedProdi && (
                        <div>
                            <div className="text-center mb-12">
                                <span className="text-red-700 font-bold uppercase tracking-widest text-sm mb-4 block">Program Studi</span>
                                <h2 className="text-4xl font-bold text-gray-900 mb-4">Pilih Program Studi</h2>
                                <p className="text-gray-500 max-w-2xl mx-auto">Tiga program studi terakreditasi yang siap membekali Anda untuk masa depan cerah di bidang peternakan.</p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                {prodiData.map((prodi, idx) => (
                                    <div
                                        key={prodi.id}
                                        className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden cursor-pointer group hover:shadow-2xl hover:-translate-y-2 transition-all animate-fade-in-up"
                                        style={{ animationDelay: `${idx * 150}ms` }}
                                        onClick={() => setSelectedProdi(prodi.id)}
                                    >
                                        <div className={`bg-gradient-to-br ${prodi.color} p-12 flex justify-center items-center text-white relative`}>
                                            {prodi.icon}
                                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                                                <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white text-gray-900 px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                                                    Lihat Detail →
                                                </span>
                                            </div>
                                        </div>
                                        <div className="p-8 text-center">
                                            <div className="flex items-center justify-center gap-2 mb-4">
                                                <h3 className="text-xl font-bold text-gray-900">{prodi.title}</h3>
                                                <span className="bg-red-700 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-sm">
                                                    {prodi.accreditation}
                                                </span>
                                            </div>
                                            <p className="text-gray-500 text-sm mb-6 leading-relaxed">{prodi.description}</p>
                                            <div className="flex items-center justify-center gap-6 text-xs text-gray-400">
                                                <span className="flex items-center gap-1"><Clock size={12} /> {prodi.durasi}</span>
                                                <span className="flex items-center gap-1"><BookOpen size={12} /> {prodi.sks}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeView === 'prodi' && selectedProdi && activeProdi && (
                        <div className="animate-fade-in">
                            <button
                                onClick={() => setSelectedProdi(null)}
                                className="flex items-center gap-2 text-red-800 font-semibold mb-8 hover:translate-x-1 transition-transform"
                            >
                                ← Kembali ke Daftar Program Studi
                            </button>

                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                {/* Info Card */}
                                <div className={`bg-gradient-to-br ${activeProdi.color} rounded-3xl p-10 text-white relative overflow-hidden shadow-2xl`}>
                                    <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                                    <div className="relative z-10">
                                        <div className="mb-8">{activeProdi.icon}</div>
                                        <h2 className="text-3xl font-bold mb-2">{activeProdi.title}</h2>
                                        <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-6">
                                            Akreditasi {activeProdi.accreditation}
                                        </span>
                                        <p className="text-white/80 text-sm leading-relaxed mb-8">{activeProdi.description}</p>

                                        <div className="space-y-4">
                                            {[
                                                { icon: <Award size={16} />, label: 'Gelar', value: activeProdi.gelar },
                                                { icon: <Clock size={16} />, label: 'Durasi', value: activeProdi.durasi },
                                                { icon: <BookOpen size={16} />, label: 'Total SKS', value: activeProdi.sks },
                                                { icon: <Users size={16} />, label: 'Kapasitas', value: activeProdi.kapasitas },
                                            ].map((item, i) => (
                                                <div key={i} className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-3">
                                                    <div className="bg-white/20 p-2 rounded-lg">{item.icon}</div>
                                                    <div>
                                                        <div className="text-white/60 text-[10px] uppercase tracking-wider">{item.label}</div>
                                                        <div className="text-white text-sm font-semibold">{item.value}</div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Detail Content */}
                                <div className="lg:col-span-2 space-y-8">
                                    {/* Kompetensi */}
                                    <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                                        <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                            <Target size={20} className="text-red-800" />
                                            Kompetensi Lulusan
                                        </h3>
                                        <div className="space-y-3">
                                            {activeProdi.kompetensi.map((k, i) => (
                                                <div key={i} className="flex items-start gap-3 bg-green-50 rounded-xl p-4">
                                                    <CheckCircle2 size={20} className="text-green-600 flex-shrink-0 mt-0.5" />
                                                    <p className="text-gray-700 text-sm">{k}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Mata Kuliah */}
                                    <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                                        <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                            <BookOpen size={20} className="text-red-800" />
                                            Mata Kuliah Unggulan
                                        </h3>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                            {activeProdi.mataKuliahUnggulan.map((mk, i) => (
                                                <div key={i} className="flex items-center gap-3 bg-slate-50 rounded-xl p-4 hover:bg-red-50 transition-colors">
                                                    <div className="w-8 h-8 bg-red-100 text-red-800 rounded-lg flex items-center justify-center text-xs font-bold">{i + 1}</div>
                                                    <span className="text-gray-700 text-sm font-medium">{mk}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Prospek Kerja */}
                                    <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                                        <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                            <Users size={20} className="text-red-800" />
                                            Prospek Karir
                                        </h3>
                                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                            {activeProdi.prospekKerja.map((pk, i) => (
                                                <div key={i} className="bg-gradient-to-br from-red-50 to-white rounded-xl p-4 text-center border border-red-100 hover:shadow-md transition-shadow">
                                                    <span className="text-gray-700 text-sm font-medium">{pk}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeView === 'kalender' && (
                        <div className="animate-fade-in max-w-4xl mx-auto">
                            <div className="text-center mb-12">
                                <span className="text-red-700 font-bold uppercase tracking-widest text-sm mb-4 block">Kalender Akademik</span>
                                <h2 className="text-4xl font-bold text-gray-900 mb-4">Tahun Akademik 2025/2026</h2>
                                <p className="text-gray-500">Jadwal kegiatan akademik sepanjang tahun</p>
                            </div>

                            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                                {kalenderData.map((item, idx) => (
                                    <div
                                        key={idx}
                                        className={`flex items-center gap-6 p-6 ${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'} hover:bg-red-50 transition-colors group`}
                                    >
                                        <div className={`w-3 h-3 rounded-full ${item.color} flex-shrink-0 group-hover:scale-150 transition-transform`}></div>
                                        <div className="w-28 flex-shrink-0">
                                            <span className="font-bold text-gray-900 text-sm">{item.bulan}</span>
                                        </div>
                                        <div className="flex-grow">
                                            <p className="text-gray-600 text-sm">{item.kegiatan}</p>
                                        </div>
                                        <Calendar size={16} className="text-gray-300 flex-shrink-0" />
                                    </div>
                                ))}
                            </div>

                            <div className="text-center mt-8">
                                <button className="bg-red-800 text-white px-8 py-3 rounded-full font-bold text-sm hover:bg-red-900 transition-colors shadow-lg flex items-center gap-2 mx-auto">
                                    <Download size={16} />
                                    Download Kalender Akademik (PDF)
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default AkademikPage;
