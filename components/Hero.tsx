
import React from 'react';
import { GraduationCap, Users, UserCheck, ShieldCheck } from 'lucide-react';

const StatCard: React.FC<{ icon: React.ReactNode; value: string; label: string }> = ({ icon, value, label }) => (
  <div className="bg-white p-6 rounded-xl shadow-lg flex flex-col items-center text-center transform hover:-translate-y-2 transition-transform border-b-4 border-red-700 w-full">
    <div className="text-red-700 mb-4">{icon}</div>
    <div className="text-3xl font-bold text-gray-800 mb-1">{value}</div>
    <div className="text-sm text-gray-500 font-medium">{label}</div>
  </div>
);

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] flex flex-col pt-24">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/id/123/1920/1080" 
          alt="Campus background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-red-900/90 to-red-800/80"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col items-center text-center">
        <span className="bg-white/20 text-white text-xs font-bold px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm border border-white/30 tracking-widest uppercase">
          Terakreditasi B oleh BAN-PT
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 max-w-4xl leading-tight">
          Fakultas Peternakan <br /> Universitas Papua
        </h1>
        <p className="text-lg md:text-xl text-white/90 max-w-3xl mb-12 leading-relaxed">
          Membangun generasi yang bermutu, kompetitif dan berkarakter kewirausahaan di bidang peternakan dan kesehatan hewan berbasis sumberdaya dan nilai kearifan lokal Papua.
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl mt-8">
          <StatCard icon={<GraduationCap size={32} />} value="3" label="Program Studi" />
          <StatCard icon={<Users size={32} />} value="1200+" label="Mahasiswa Aktif" />
          <StatCard icon={<UserCheck size={32} />} value="45+" label="Dosen Berpengalaman" />
          <StatCard icon={<ShieldCheck size={32} />} value="B" label="Akreditasi" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
