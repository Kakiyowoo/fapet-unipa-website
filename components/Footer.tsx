
import React from 'react';
import { Instagram, Facebook, MessageCircle, Youtube, MapPin, Phone, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-red-800 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <a href="#/" className="flex items-center gap-3 mb-6 group">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center p-1 group-hover:shadow-lg transition-shadow">
                <img src="https://picsum.photos/id/10/100/100" alt="UNIPA Logo" className="w-full h-full object-contain rounded-full" />
              </div>
              <div>
                <h1 className="text-white font-bold text-base leading-tight uppercase">Fakultas Peternakan</h1>
                <h2 className="text-red-200 font-medium text-xs uppercase">Universitas Papua</h2>
              </div>
            </a>
            <p className="text-red-100/80 text-sm leading-relaxed mb-8 max-w-sm">
              Membangun generasi yang bermutu, kompetitif dan berkarakter kewirausahaan di bidang peternakan dan kesehatan hewan berbasis sumberdaya dan nilai kearifan lokal Papua.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-red-700 rounded-lg flex items-center justify-center hover:bg-white hover:text-red-800 transition-all shadow-md">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-red-700 rounded-lg flex items-center justify-center hover:bg-white hover:text-red-800 transition-all shadow-md">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-red-700 rounded-lg flex items-center justify-center hover:bg-white hover:text-red-800 transition-all shadow-md">
                <MessageCircle size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-red-700 rounded-lg flex items-center justify-center hover:bg-white hover:text-red-800 transition-all shadow-md">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-red-700 pb-2">Tautan Cepat</h4>
            <ul className="space-y-4 text-sm text-red-100/80">
              <li><a href="#/profil" className="hover:text-white transition-colors">Profil</a></li>
              <li><a href="#/akademik" className="hover:text-white transition-colors">Program Studi</a></li>
              <li><a href="#/penelitian" className="hover:text-white transition-colors">Penelitian</a></li>
              <li><a href="#/berita" className="hover:text-white transition-colors">Berita</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-red-700 pb-2">Akademik</h4>
            <ul className="space-y-4 text-sm text-red-100/80">
              <li><a href="#/akademik" className="hover:text-white transition-colors">Portal Akademik</a></li>
              <li><a href="#/akademik" className="hover:text-white transition-colors">Kalender Akademik</a></li>
              <li><a href="#/fasilitas" className="hover:text-white transition-colors">Fasilitas</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-red-700 pb-2">Sumber Daya</h4>
            <ul className="space-y-4 text-sm text-red-100/80">
              <li><a href="#/perencanaan" className="hover:text-white transition-colors">Kerjasama</a></li>
              <li><a href="#/penelitian" className="hover:text-white transition-colors">Jurnal</a></li>
              <li><a href="#/penelitian" className="hover:text-white transition-colors">Pengabdian</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-red-700/50">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex gap-4">
              <MapPin className="text-red-300 flex-shrink-0" />
              <div>
                <h5 className="font-bold text-sm mb-1">Alamat</h5>
                <p className="text-red-100/70 text-xs leading-relaxed">
                  Jalan Gunung Salju, Amban <br /> Manokwari, Papua Barat 98314
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <Phone className="text-red-300 flex-shrink-0" />
              <div>
                <h5 className="font-bold text-sm mb-1">Telepon</h5>
                <p className="text-red-100/70 text-xs leading-relaxed">
                  (+62) 0812 - 2345 - 5557
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <Mail className="text-red-300 flex-shrink-0" />
              <div>
                <h5 className="font-bold text-sm mb-1">Email</h5>
                <p className="text-red-100/70 text-xs leading-relaxed">
                  fapet@unipa.ac.id
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-red-700/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs text-red-100/50 tracking-widest uppercase">
            © 2026 Fakultas Peternakan Universitas Papua. All rights reserved.
          </span>
          <a href="#/admin" className="text-xs text-red-100/30 hover:text-red-100/60 transition-colors">
            Admin Login
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
