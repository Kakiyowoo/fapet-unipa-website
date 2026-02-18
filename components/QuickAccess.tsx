
import React from 'react';
import { Globe, FileText, CalendarRange } from 'lucide-react';

const AccessCard: React.FC<{
  title: string;
  subtitle: string;
  icon: React.ReactNode;
}> = ({ title, subtitle, icon }) => (
  <button className="bg-red-800 p-10 rounded-3xl flex flex-col items-center text-center text-white shadow-xl hover:bg-red-900 hover:scale-105 transition-all w-full max-w-xs group">
    <div className="mb-8 transform group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-3">{title}</h3>
    <p className="text-red-100 text-sm font-medium">{subtitle}</p>
  </button>
);

const QuickAccess: React.FC = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-4 tracking-tight">Akses Cepat</h2>
        <p className="text-gray-500 text-lg mb-16">Portal layanan untuk mahasiswa dan dosen</p>

        <div className="flex flex-wrap justify-center gap-12">
          <AccessCard 
            title="Portal Mahasiswa"
            subtitle="Sistem informasi akademik"
            icon={<Globe size={80} strokeWidth={1.5} />}
          />
          <AccessCard 
            title="Dokumen"
            subtitle="Panduan & template"
            icon={<FileText size={80} strokeWidth={1.5} />}
          />
          <AccessCard 
            title="Kalender Akademik"
            subtitle="Jadwal Kegiatan"
            icon={<CalendarRange size={80} strokeWidth={1.5} />}
          />
        </div>
      </div>
    </section>
  );
};

export default QuickAccess;
