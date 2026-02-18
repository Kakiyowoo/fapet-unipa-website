import React, { useState, useMemo } from 'react';
import {
    Calendar, ArrowRight, Search, Tag, Clock, Eye,
    ChevronLeft, ChevronRight, Share2, BookmarkPlus,
    ArrowLeft
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { getBerita, BeritaItem } from '../store/dataStore';

const categories = ['Semua', 'Akademik', 'Kegiatan', 'Kuliah Umum', 'Pengabdian', 'Prestasi'];

const BeritaPage: React.FC = () => {
    const [activeCategory, setActiveCategory] = useState('Semua');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedBerita, setSelectedBerita] = useState<BeritaItem | null>(null);

    const beritaData = useMemo(() => getBerita(), []);

    const filteredBerita = beritaData.filter(b => {
        const matchCategory = activeCategory === 'Semua' || b.category === activeCategory;
        const matchSearch = b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            b.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCategory && matchSearch;
    });

    if (selectedBerita) {
        return (
            <div>
                <PageHeader
                    title={selectedBerita.category}
                    subtitle=""
                    breadcrumbs={[
                        { label: 'Berita', path: '/berita' },
                        { label: selectedBerita.title.slice(0, 40) + '...' }
                    ]}
                    backgroundImage={selectedBerita.imageUrl}
                />

                <section className="py-12 bg-slate-50">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <button
                            onClick={() => setSelectedBerita(null)}
                            className="flex items-center gap-2 text-red-800 font-semibold mb-8 hover:translate-x-1 transition-transform"
                        >
                            <ArrowLeft size={18} /> Kembali ke Daftar Berita
                        </button>

                        <article className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 animate-fade-in">
                            <div className="relative h-72 md:h-96 overflow-hidden">
                                <img src={selectedBerita.imageUrl} alt={selectedBerita.title} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                                <div className="absolute top-4 left-4">
                                    <span className="bg-red-800 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">
                                        {selectedBerita.category}
                                    </span>
                                </div>
                            </div>

                            <div className="p-8 md:p-12">
                                <h1 className="text-2xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                                    {selectedBerita.title}
                                </h1>

                                <div className="flex flex-wrap items-center gap-6 text-sm text-gray-400 mb-8 pb-8 border-b border-gray-100">
                                    <span className="flex items-center gap-2"><Calendar size={14} /> {selectedBerita.date}</span>
                                    <span className="flex items-center gap-2"><Clock size={14} /> {selectedBerita.readTime} baca</span>
                                    <span className="flex items-center gap-2"><Eye size={14} /> {selectedBerita.views} tampilan</span>
                                    <span className="flex items-center gap-2">Oleh: {selectedBerita.author}</span>
                                </div>

                                <div className="prose prose-lg max-w-none">
                                    {selectedBerita.content.split('\n').map((paragraph, idx) => (
                                        <p key={idx} className="text-gray-600 leading-relaxed mb-4">
                                            {paragraph}
                                        </p>
                                    ))}
                                </div>

                                {/* Share */}
                                <div className="mt-10 pt-8 border-t border-gray-100 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <span className="text-gray-400 text-sm font-medium">Bagikan:</span>
                                        <button className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center hover:bg-blue-200 transition-colors">
                                            <Share2 size={16} />
                                        </button>
                                    </div>
                                    <button className="flex items-center gap-2 text-red-800 font-bold text-sm hover:bg-red-50 px-4 py-2 rounded-lg transition-colors">
                                        <BookmarkPlus size={16} /> Simpan
                                    </button>
                                </div>
                            </div>
                        </article>

                        {/* Related News */}
                        <div className="mt-12">
                            <h3 className="text-xl font-bold text-gray-900 mb-6">Berita Terkait</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {beritaData
                                    .filter(b => b.id !== selectedBerita.id && b.category === selectedBerita.category)
                                    .slice(0, 2)
                                    .map(b => (
                                        <div
                                            key={b.id}
                                            className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 cursor-pointer hover:shadow-lg transition-shadow"
                                            onClick={() => { setSelectedBerita(b); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                                        >
                                            <div className="flex h-32">
                                                <img src={b.imageUrl} alt={b.title} className="w-32 h-full object-cover" />
                                                <div className="p-4 flex flex-col justify-center">
                                                    <span className="text-xs text-red-800 font-bold mb-1">{b.category}</span>
                                                    <h4 className="font-bold text-gray-900 text-sm line-clamp-2">{b.title}</h4>
                                                    <span className="text-gray-400 text-xs mt-1">{b.date}</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        );
    }

    return (
        <div>
            <PageHeader
                title="Berita & Kegiatan"
                subtitle="Informasi terkini seputar Fakultas Peternakan UNIPA"
                breadcrumbs={[{ label: 'Berita' }]}
                backgroundImage="https://picsum.photos/id/302/1920/600"
            />

            <section className="py-12 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Search & Filter */}
                    <div className="flex flex-col md:flex-row gap-4 mb-10">
                        <div className="relative flex-grow">
                            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Cari berita..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-800/20 focus:border-red-800 text-sm shadow-sm"
                            />
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setActiveCategory(cat)}
                                    className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeCategory === cat
                                        ? 'bg-red-800 text-white'
                                        : 'bg-white text-gray-500 hover:bg-red-50'
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Featured (First Item) */}
                    {filteredBerita.length > 0 && (
                        <div
                            className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 mb-10 cursor-pointer group animate-fade-in"
                            onClick={() => setSelectedBerita(filteredBerita[0])}
                        >
                            <div className="grid grid-cols-1 lg:grid-cols-2">
                                <div className="relative h-64 lg:h-auto overflow-hidden">
                                    <img src={filteredBerita[0].imageUrl} alt={filteredBerita[0].title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                    <div className="absolute top-4 left-4">
                                        <span className="bg-red-800 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">
                                            {filteredBerita[0].category}
                                        </span>
                                    </div>
                                </div>
                                <div className="p-8 lg:p-12 flex flex-col justify-center">
                                    <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
                                        <span className="flex items-center gap-1"><Calendar size={14} /> {filteredBerita[0].date}</span>
                                        <span className="flex items-center gap-1"><Clock size={14} /> {filteredBerita[0].readTime}</span>
                                    </div>
                                    <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4 leading-tight group-hover:text-red-800 transition-colors">
                                        {filteredBerita[0].title}
                                    </h2>
                                    <p className="text-gray-500 text-sm leading-relaxed mb-6">{filteredBerita[0].excerpt}</p>
                                    <span className="flex items-center text-red-700 font-bold text-sm group-hover:translate-x-2 transition-transform">
                                        Baca Selengkapnya <ArrowRight size={16} className="ml-2" />
                                    </span>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredBerita.slice(1).map((berita, idx) => (
                            <div
                                key={berita.id}
                                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-gray-100 group cursor-pointer animate-fade-in-up"
                                style={{ animationDelay: `${idx * 100}ms` }}
                                onClick={() => setSelectedBerita(berita)}
                            >
                                <div className="relative h-52 overflow-hidden">
                                    <img src={berita.imageUrl} alt={berita.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                    <div className="absolute top-4 left-4">
                                        <span className="bg-red-800 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">
                                            {berita.category}
                                        </span>
                                    </div>
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center gap-4 text-gray-400 text-xs mb-3">
                                        <span className="flex items-center gap-1"><Calendar size={12} /> {berita.date}</span>
                                        <span className="flex items-center gap-1"><Eye size={12} /> {berita.views}</span>
                                    </div>
                                    <h3 className="text-lg font-bold text-gray-800 mb-3 leading-tight group-hover:text-red-700 transition-colors line-clamp-2">
                                        {berita.title}
                                    </h3>
                                    <p className="text-gray-500 text-sm mb-6 line-clamp-2 leading-relaxed">
                                        {berita.excerpt}
                                    </p>
                                    <span className="flex items-center text-red-700 font-bold text-sm group-hover:translate-x-1 transition-transform">
                                        Baca Selengkapnya <ArrowRight size={16} className="ml-2" />
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {filteredBerita.length === 0 && (
                        <div className="text-center py-16 text-gray-400">
                            <Search size={48} className="mx-auto mb-4 opacity-20" />
                            <p className="text-lg">Berita tidak ditemukan.</p>
                            <p className="text-sm">Coba ubah kata kunci atau filter pencarian.</p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default BeritaPage;
