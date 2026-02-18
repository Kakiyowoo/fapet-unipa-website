
import React from 'react';
import { ExternalLink } from 'lucide-react';

const ResearchCard: React.FC<{
  title: string;
  description: string;
  imageUrl: string;
  linkText: string;
}> = ({ title, description, imageUrl, linkText }) => (
  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col hover:shadow-md transition-shadow">
    <div className="h-48">
      <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
    </div>
    <div className="p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-500 text-xs mb-6 uppercase tracking-wider leading-tight">
        {description}
      </p>
      <a href="#/penelitian" className="flex items-center text-red-800 font-bold text-xs hover:underline uppercase tracking-widest">
        {linkText} <ExternalLink size={14} className="ml-2" />
      </a>
    </div>
  </div>
);

const ResearchSection: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-red-700 font-bold uppercase tracking-widest text-sm mb-4 block">Penelitian & Pengabdian</span>
        <h2 className="text-4xl font-bold text-gray-900 mb-6">Kontribusi Untuk Masyarakat</h2>
        <p className="text-gray-600 max-w-3xl mx-auto mb-16 leading-relaxed">
          Menghasilkan penelitian berkualitas dan pengabdian masyarakat yang berdampak nyata untuk kemajuan sektor peternakan di Papua Barat.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <ResearchCard
            title="Jurnal Penelitian"
            description="JIPVET - Jurnal Ilmu Peternakan dan Veteriner Tropis"
            imageUrl="https://picsum.photos/id/111/600/400"
            linkText="Kunjungi Portal"
          />
          <ResearchCard
            title="Jurnal Pengabdian"
            description="IGKOJEI - Inovasi Guna Kesejahteraan Masyarakat"
            imageUrl="https://picsum.photos/id/160/600/400"
            linkText="Kunjungi Portal"
          />
          <ResearchCard
            title="Kerjasama Penelitian"
            description="Kolaborasi dengan institusi nasional dan internasional"
            imageUrl="https://picsum.photos/id/201/600/400"
            linkText="Kunjungi Portal"
          />
        </div>
      </div>
    </section>
  );
};

export default ResearchSection;
