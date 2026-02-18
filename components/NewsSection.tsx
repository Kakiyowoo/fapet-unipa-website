
import React from 'react';
import { Calendar, ArrowRight } from 'lucide-react';
import { NewsItem } from '../types';

const newsData: NewsItem[] = [
  {
    id: 1,
    category: 'Akademik',
    title: 'KULIAH UMUM FAPET UNIPA: Upaya Peningkatan Mutu Genetik Sapi Bali ...',
    excerpt: 'Fakultas Peternakan UNIPA menyelenggarakan Kuliah Umum dengan Prof. Dr. Ir. Andoyo Supriyantono membahas peningkatan mutu genetik Sapi Bali.',
    date: '26 Januari 2026',
    imageUrl: 'https://picsum.photos/id/42/800/500'
  },
  {
    id: 2,
    category: 'Kegiatan',
    title: 'Fakultas Peternakan UNIPA Gelar Perayaan Natal 2025',
    excerpt: 'Perayaan Natal berlangsung penuh sukacita dengan tema "Allah Hadir untuk Menyelamatkan Keluarga, Matius 1:21-24".',
    date: '11 Desember 2025',
    imageUrl: 'https://picsum.photos/id/60/800/500'
  },
  {
    id: 3,
    category: 'Kuliah Umum',
    title: 'Kuliah Umum Dukungan untuk ODHA dengan Pakar Komunikasi Kesehatan',
    excerpt: 'Memperingati Hari HIV/AIDS Sedunia dengan menghadirkan Prof. Nancy Muturi, Ph.D. dari Kansas State University.',
    date: '3 Desember 2025',
    imageUrl: 'https://picsum.photos/id/100/800/500'
  }
];

const NewsCard: React.FC<{ news: NewsItem }> = ({ news }) => (
  <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-gray-100 group">
    <div className="relative h-56 overflow-hidden">
      <img src={news.imageUrl} alt={news.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
      <div className="absolute top-4 left-4">
        <span className="bg-red-800 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">
          {news.category}
        </span>
      </div>
    </div>
    <div className="p-6">
      <div className="flex items-center text-gray-500 text-xs mb-3">
        <Calendar size={14} className="mr-2" />
        {news.date}
      </div>
      <h3 className="text-lg font-bold text-gray-800 mb-3 leading-tight group-hover:text-red-700 transition-colors line-clamp-2">
        {news.title}
      </h3>
      <p className="text-gray-600 text-sm mb-6 line-clamp-3 leading-relaxed">
        {news.excerpt}
      </p>
      <a href="#/berita" className="flex items-center text-red-700 font-bold text-sm hover:translate-x-1 transition-transform">
        Baca Selengkapnya <ArrowRight size={16} className="ml-2" />
      </a>
    </div>
  </div>
);

const NewsSection: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col mb-12">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-0.5 w-10 bg-red-700"></div>
            <span className="text-red-700 font-bold uppercase tracking-widest text-sm">Berita Terkini</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-900">Berita & Kegiatan</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsData.map(news => (
            <NewsCard key={news.id} news={news} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
