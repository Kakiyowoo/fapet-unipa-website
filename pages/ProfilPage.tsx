import React, { useState, useMemo } from 'react';
import {
    Target, Eye, Award, Users, BookOpen, Building2,
    ChevronDown, ChevronUp, MapPin, GraduationCap,
    Heart, Star, Briefcase, Globe, Mail, Phone
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { getDosen, DosenItem, getStruktur, StrukturItem } from '../store/dataStore';

const tabs = [
    { id: 'sejarah', label: 'Sejarah', icon: <BookOpen size={18} /> },
    { id: 'visimisi', label: 'Visi & Misi', icon: <Target size={18} /> },
    { id: 'struktur', label: 'Struktur Organisasi', icon: <Users size={18} /> },
    { id: 'dosen', label: 'Profil Dosen', icon: <GraduationCap size={18} /> },
];

const prodiConfig: Record<string, string> = {
    's1-peternakan': 'S1 Peternakan',
    's1-nutrisi': 'S1 Nutrisi & Teknologi Pakan',
    'd3-keswan': 'D3 Kesehatan Hewan',
};

const ProfilPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState('sejarah');
    const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

    // Load data from store
    const strukturData = useMemo(() => getStruktur(), []);

    return (
        <div>
            <PageHeader
                title="Profil Fakultas"
                subtitle="Mengenal lebih dekat Fakultas Peternakan Universitas Papua"
                breadcrumbs={[{ label: 'Profil' }]}
                backgroundImage="https://picsum.photos/id/316/1920/600"
            />

            <section className="py-12 bg-gradient-to-b from-slate-50 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Tabs */}
                    <div className="flex flex-wrap gap-2 mb-12 justify-center">
                        {tabs.map(tab => (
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

                    {/* Tab Content */}
                    <div>
                        {activeTab === 'sejarah' && (
                            <div className="max-w-5xl mx-auto animate-fade-in">
                                <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100">
                                    <div className="flex items-center gap-4 mb-8">
                                        <div className="bg-red-800 text-white p-3 rounded-xl">
                                            <BookOpen size={28} />
                                        </div>
                                        <h2 className="text-3xl font-bold text-gray-900">Sejarah Singkat</h2>
                                    </div>
                                    <div className="space-y-6 text-gray-600 leading-relaxed">
                                        <p>Fakultas Peternakan Universitas Papua (UNIPA) didirikan berdasarkan Surat Keputusan Presiden Republik Indonesia Nomor 153 Tahun 2000 tentang Pendirian Universitas Negeri Papua, yang merupakan pengembangan dari Fakultas Pertanian Universitas Cenderawasih di Manokwari.</p>
                                        <p>Sebagai salah satu fakultas tertua di UNIPA, Fakultas Peternakan memiliki peran strategis dalam pengembangan sumber daya manusia di bidang peternakan dan kesehatan hewan di Tanah Papua. Fakultas ini terus berkembang seiring dengan meningkatnya kebutuhan tenaga profesional di bidang peternakan.</p>

                                        <div className="bg-red-50 rounded-2xl p-8 my-8">
                                            <h3 className="text-xl font-bold text-red-800 mb-4">Program Studi</h3>
                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                                {[
                                                    { name: 'S1 Peternakan', akreditasi: 'B', tahun: '2000' },
                                                    { name: 'S1 Nutrisi & Teknologi Pakan', akreditasi: 'B', tahun: '2019' },
                                                    { name: 'D3 Kesehatan Hewan', akreditasi: 'B', tahun: '2015' },
                                                ].map((prodi, idx) => (
                                                    <div key={idx} className="bg-white rounded-xl p-5 shadow-sm">
                                                        <h4 className="font-bold text-gray-900 mb-2">{prodi.name}</h4>
                                                        <div className="flex items-center gap-3 text-sm">
                                                            <span className="bg-green-100 text-green-700 font-bold px-3 py-0.5 rounded-full">Akreditasi {prodi.akreditasi}</span>
                                                            <span className="text-gray-400">Est. {prodi.tahun}</span>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* FAQ */}
                                        <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">Pertanyaan Umum</h3>
                                        {[
                                            { q: 'Apa saja program studi yang ditawarkan?', a: 'Fakultas Peternakan UNIPA menawarkan tiga program studi: S1 Peternakan, S1 Nutrisi dan Teknologi Pakan (prodi baru sejak 2019), dan D3 Kesehatan Hewan.' },
                                            { q: 'Bagaimana prospek lulusan?', a: 'Lulusan Fapet UNIPA memiliki prospek kerja yang luas, meliputi industri peternakan, lembaga pemerintah (Dinas Peternakan), lembaga penelitian, wirausaha peternakan, serta organisasi internasional.' },
                                            { q: 'Apakah tersedia beasiswa?', a: 'Ya, tersedia berbagai jenis beasiswa seperti Bidikmisi/KIP-Kuliah, beasiswa prestasi, beasiswa Papua, dan beasiswa dari mitra kerjasama.' },
                                        ].map((faq, idx) => (
                                            <div key={idx} className="border border-gray-200 rounded-xl overflow-hidden mb-3">
                                                <button
                                                    onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                                                    className="w-full flex items-center justify-between p-5 text-left bg-white hover:bg-gray-50 transition-colors"
                                                >
                                                    <span className="font-semibold text-gray-900">{faq.q}</span>
                                                    {expandedFaq === idx ? <ChevronUp size={20} className="text-gray-400" /> : <ChevronDown size={20} className="text-gray-400" />}
                                                </button>
                                                {expandedFaq === idx && (
                                                    <div className="px-5 pb-5 text-gray-500 text-sm leading-relaxed animate-fade-in">
                                                        {faq.a}
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'visimisi' && (
                            <div className="max-w-5xl mx-auto">
                                {/* Vision */}
                                <div className="bg-gradient-to-br from-red-800 to-red-900 rounded-3xl p-10 md:p-14 text-white mb-10 relative overflow-hidden shadow-2xl animate-scale-in">
                                    <div className="absolute top-0 right-0 w-72 h-72 bg-white/5 rounded-full -translate-y-1/3 translate-x-1/3"></div>
                                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/3 -translate-x-1/3"></div>
                                    <div className="relative z-10">
                                        <div className="flex items-center gap-3 mb-6">
                                            <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
                                                <Eye size={28} />
                                            </div>
                                            <h2 className="text-3xl font-bold">Visi</h2>
                                        </div>
                                        <p className="text-xl leading-relaxed text-white/90 font-medium">
                                            "Menjadi Fakultas Peternakan yang bermutu, menghasilkan lulusan yang kompetitif dan berkarakter kewirausahaan di bidang peternakan dan kesehatan hewan berbasis sumberdaya dan nilai kearifan lokal Papua."
                                        </p>
                                    </div>
                                </div>

                                {/* Mission */}
                                <div className="bg-white rounded-3xl p-10 md:p-14 shadow-xl border border-gray-100 animate-fade-in-up delay-200">
                                    <div className="flex items-center gap-3 mb-8">
                                        <div className="bg-red-800 text-white p-3 rounded-xl">
                                            <Target size={28} />
                                        </div>
                                        <h2 className="text-3xl font-bold text-gray-900">Misi</h2>
                                    </div>
                                    <div className="space-y-6">
                                        {[
                                            'Menyelenggarakan pendidikan tinggi di bidang peternakan dan kesehatan hewan yang bermutu dan relevan dengan kebutuhan masyarakat.',
                                            'Melaksanakan penelitian inovatif yang berkontribusi pada pengembangan ilmu pengetahuan dan teknologi peternakan tropis.',
                                            'Melaksanakan pengabdian kepada masyarakat berbasis keilmuan peternakan untuk meningkatkan kesejahteraan masyarakat Papua.',
                                            'Menjalin kerjasama strategis dengan pemerintah, industri, dan institusi pendidikan tinggi lainnya baik nasional maupun internasional.',
                                            'Mengembangkan tata kelola fakultas yang transparan, akuntabel, dan berkesinambungan.',
                                        ].map((misi, idx) => (
                                            <div key={idx} className="flex gap-4 items-start group">
                                                <div className="flex-shrink-0 w-10 h-10 bg-red-100 text-red-800 rounded-xl flex items-center justify-center font-bold text-sm group-hover:bg-red-800 group-hover:text-white transition-all shadow-sm">
                                                    {idx + 1}
                                                </div>
                                                <p className="text-gray-600 leading-relaxed pt-2">{misi}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Values */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
                                    {[
                                        { icon: <Award size={32} />, title: 'Bermutu', desc: 'Standar pendidikan tinggi yang berkualitas' },
                                        { icon: <Heart size={32} />, title: 'Berkarakter', desc: 'Mengedepankan nilai dan etika profesi' },
                                        { icon: <Briefcase size={32} />, title: 'Kewirausahaan', desc: 'Jiwa entrepreneurship yang kuat' },
                                        { icon: <MapPin size={32} />, title: 'Kearifan Lokal', desc: 'Berbasis budaya dan sumber daya Papua' },
                                    ].map((val, idx) => (
                                        <div key={idx} className="bg-white p-8 rounded-2xl text-center shadow-lg border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all animate-fade-in-up" style={{ animationDelay: `${idx * 150}ms` }}>
                                            <div className="text-red-800 mb-4 flex justify-center">{val.icon}</div>
                                            <h3 className="font-bold text-gray-900 text-lg mb-2">{val.title}</h3>
                                            <p className="text-gray-500 text-sm">{val.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'struktur' && (
                            <div className="animate-fade-in">
                                <div className="text-center mb-12">
                                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Struktur Organisasi</h2>
                                    <p className="text-gray-500 max-w-2xl mx-auto">Pimpinan dan jajaran struktural Fakultas Peternakan Universitas Papua</p>
                                </div>

                                {/* Dekan - Feature Card */}
                                {strukturData.length > 0 && (
                                    <div className="max-w-lg mx-auto mb-12">
                                        <div className="bg-gradient-to-br from-red-800 to-red-900 rounded-3xl p-8 text-center text-white shadow-2xl relative overflow-hidden">
                                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                                            <img src={strukturData[0].foto} alt={strukturData[0].nama} className="w-28 h-28 rounded-full mx-auto mb-4 border-4 border-white/30 object-cover shadow-lg" />
                                            <h3 className="text-xl font-bold mb-1">{strukturData[0].nama}</h3>
                                            <span className="bg-white/20 text-white text-xs font-bold px-4 py-1 rounded-full backdrop-blur-sm">{strukturData[0].jabatan}</span>
                                        </div>
                                    </div>
                                )}

                                {/* Other members */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                    {strukturData.slice(1).map((person, idx) => (
                                        <div key={person.id} className="bg-white rounded-2xl p-6 text-center shadow-md border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all group">
                                            <div className="relative inline-block mb-4">
                                                <img src={person.foto} alt={person.nama} className="w-24 h-24 rounded-full object-cover border-4 border-gray-100 group-hover:border-red-200 transition-colors" />
                                                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white"></div>
                                            </div>
                                            <h3 className="font-bold text-gray-900 text-sm mb-1 leading-tight">{person.nama}</h3>
                                            <span className="text-red-700 text-xs font-semibold">{person.jabatan}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'dosen' && (
                            <DosenSection />
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

/* ===================== Dosen Section Component ===================== */
const DosenSection: React.FC = () => {
    const allDosen = useMemo(() => getDosen(), []);
    const prodiKeys = Object.keys(prodiConfig);
    const [activeProdi, setActiveProdi] = useState(prodiKeys[0]);

    const dosenByProdi = useMemo(() => {
        const grouped: Record<string, DosenItem[]> = {};
        for (const key of prodiKeys) {
            grouped[key] = allDosen.filter(d => d.prodi === key);
        }
        return grouped;
    }, [allDosen]);

    const currentDosen = dosenByProdi[activeProdi] || [];

    return (
        <div className="animate-fade-in">
            <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Profil Dosen</h2>
                <p className="text-gray-500 max-w-2xl mx-auto">Tenaga pengajar profesional dan berpengalaman di setiap program studi</p>
            </div>

            {/* Total Stats */}
            <div className="bg-gradient-to-r from-red-800 to-red-900 rounded-3xl p-8 mb-10 grid grid-cols-1 sm:grid-cols-3 gap-6 text-white shadow-xl">
                {prodiKeys.map((key) => (
                    <div key={key} className="text-center">
                        <div className="text-3xl font-bold mb-1">{(dosenByProdi[key] || []).length}</div>
                        <div className="text-red-200 text-sm font-medium">{prodiConfig[key]}</div>
                    </div>
                ))}
            </div>

            {/* Prodi Filter */}
            <div className="flex flex-wrap gap-3 justify-center mb-10">
                {prodiKeys.map((key) => (
                    <button
                        key={key}
                        onClick={() => setActiveProdi(key)}
                        className={`px-6 py-3 rounded-full font-semibold text-sm transition-all ${activeProdi === key
                            ? 'bg-red-800 text-white shadow-lg shadow-red-800/30 scale-105'
                            : 'bg-white text-gray-600 hover:bg-red-50 shadow-md'
                            }`}
                    >
                        {prodiConfig[key]}
                    </button>
                ))}
            </div>

            {/* Prodi Header */}
            <div className="flex items-center gap-3 mb-8">
                <div className="h-0.5 w-10 bg-red-700"></div>
                <span className="text-red-700 font-bold uppercase tracking-widest text-sm">{prodiConfig[activeProdi]}</span>
                <div className="h-0.5 flex-grow bg-gray-200"></div>
                <span className="text-gray-400 text-sm">{currentDosen.length} Dosen</span>
            </div>

            {/* Dosen Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {currentDosen.map((dosen, idx) => (
                    <div
                        key={dosen.id}
                        className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all group animate-fade-in-up"
                        style={{ animationDelay: `${idx * 80}ms` }}
                    >
                        {/* Card Header with gradient */}
                        <div className="bg-gradient-to-br from-red-800 to-red-900 h-20 relative">
                            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2">
                                <img
                                    src={dosen.foto}
                                    alt={dosen.nama}
                                    className="w-20 h-20 rounded-full border-4 border-white object-cover shadow-lg group-hover:scale-105 transition-transform"
                                />
                            </div>
                        </div>

                        {/* Card Body */}
                        <div className="pt-12 pb-6 px-5 text-center">
                            <h3 className="font-bold text-gray-900 text-sm leading-tight mb-1">{dosen.nama}</h3>
                            <span className="text-red-700 text-xs font-semibold block mb-1">{dosen.jabatan}</span>
                            <span className="text-gray-400 text-[10px] block mb-4">{dosen.pendidikan}</span>

                            {/* Keahlian Tags */}
                            <div className="flex flex-wrap justify-center gap-1.5 mb-4">
                                {dosen.keahlian.map((skill, i) => (
                                    <span key={i} className="bg-red-50 text-red-700 text-[10px] font-bold px-2.5 py-1 rounded-full">
                                        {skill}
                                    </span>
                                ))}
                            </div>

                            {/* Contact */}
                            <div className="pt-4 border-t border-gray-100">
                                <a href={`mailto:${dosen.email}`} className="flex items-center justify-center gap-2 text-gray-400 text-xs hover:text-red-700 transition-colors">
                                    <Mail size={12} /> {dosen.email}
                                </a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {currentDosen.length === 0 && (
                <div className="text-center py-12 text-gray-400 bg-white rounded-2xl">
                    <GraduationCap size={32} className="mx-auto mb-2 opacity-20" />
                    <p className="text-sm">Belum ada data dosen untuk prodi ini.</p>
                </div>
            )}
        </div>
    );
};

export default ProfilPage;
