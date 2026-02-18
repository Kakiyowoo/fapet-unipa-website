
import React from 'react';
import { GraduationCap, Heart, Leaf } from 'lucide-react';

const ProgramCard: React.FC<{
  title: string;
  accreditation: string;
  description: string;
  icon: React.ReactNode;
}> = ({ title, accreditation, description, icon }) => (
  <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden flex flex-col group">
    <div className="bg-red-800 p-10 flex justify-center items-center text-white relative">
      {icon}
      <div className="absolute -bottom-1 w-12 h-1 bg-white opacity-0 group-hover:opacity-100 transition-opacity"></div>
    </div>
    <div className="p-8 flex flex-col flex-grow text-center">
      <div className="flex items-center justify-center gap-2 mb-4">
        <h3 className="text-xl font-bold text-gray-900">{title}</h3>
        <span className="bg-red-700 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-sm">
          {accreditation}
        </span>
      </div>
      <p className="text-gray-600 text-sm mb-8 leading-relaxed">
        {description}
      </p>
      <div className="mt-auto">
        <a href="#/akademik" className="block w-full py-3 px-6 rounded-lg border-2 border-red-800 text-red-800 font-bold hover:bg-red-800 hover:text-white transition-all text-sm text-center">
          Selengkapnya
        </a>
      </div>
    </div>
  </div>
);

const ProgramSection: React.FC = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-red-700 font-bold uppercase tracking-widest text-sm mb-4 block">Program Studi</span>
        <h2 className="text-4xl font-bold text-gray-900 mb-6">Pilihan Program Unggulan</h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-16 leading-relaxed">
          Kami menawarkan tiga program studi terakreditasi yang dirancang untuk memenuhi kebutuhan industri peternakan modern di Papua Barat.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <ProgramCard
            title="S1 Peternakan"
            accreditation="B"
            description="Program studi yang mempelajari seluruh aspek peternakan dari produksi hingga manajemen ternak."
            icon={<GraduationCap size={80} strokeWidth={1} />}
          />
          <ProgramCard
            title="D3 Kesehatan Hewan"
            accreditation="B"
            description="Program yang menyiapkan tenaga ahli dalam kesehatan dan kesejahteraan hewan ternak."
            icon={<Heart size={80} strokeWidth={1} />}
          />
          <ProgramCard
            title="S1 Nutrisi dan Teknologi Pakan"
            accreditation="B"
            description="Fokus pada pengembangan pakan ternak berkualitas dan teknologi pengolahan pakan modern."
            icon={<Leaf size={80} strokeWidth={1} />}
          />
        </div>

        <div className="flex flex-col items-center">
          <p className="text-gray-500 text-xs font-medium mb-6 uppercase tracking-wider">Semua Program Studi terakreditasi oleh BAN-PT</p>
          <a href="#/akademik" className="bg-red-800 text-white px-10 py-4 rounded-full font-bold shadow-xl hover:bg-red-900 transition-colors uppercase text-sm tracking-widest inline-block">
            Informasi Selengkapnya
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProgramSection;
