import React from 'react';
import { ChevronRight, Home } from 'lucide-react';

interface PageHeaderProps {
    title: string;
    subtitle?: string;
    breadcrumbs: { label: string; path?: string }[];
    backgroundImage?: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, breadcrumbs, backgroundImage }) => {
    return (
        <section className="relative pt-20">
            <div className="relative h-64 md:h-80 overflow-hidden">
                <img
                    src={backgroundImage || "https://picsum.photos/id/180/1920/600"}
                    alt="Page Banner"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-red-900/95 via-red-800/90 to-red-900/80"></div>

                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>

                <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
                    {/* Breadcrumbs */}
                    <nav className="flex items-center gap-2 text-sm text-white/70 mb-6 animate-fade-in">
                        <a href="#/" className="flex items-center gap-1 hover:text-white transition-colors">
                            <Home size={14} />
                            <span>Beranda</span>
                        </a>
                        {breadcrumbs.map((crumb, idx) => (
                            <React.Fragment key={idx}>
                                <ChevronRight size={14} className="text-white/40" />
                                {crumb.path ? (
                                    <a href={`#${crumb.path}`} className="hover:text-white transition-colors">{crumb.label}</a>
                                ) : (
                                    <span className="text-white font-medium">{crumb.label}</span>
                                )}
                            </React.Fragment>
                        ))}
                    </nav>

                    <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 animate-fade-in-up tracking-tight">
                        {title}
                    </h1>
                    {subtitle && (
                        <p className="text-white/80 text-base md:text-lg max-w-2xl animate-fade-in-up delay-200 leading-relaxed">
                            {subtitle}
                        </p>
                    )}
                </div>
            </div>

            {/* Wave SVG */}
            <div className="absolute bottom-0 left-0 right-0 overflow-hidden" style={{ lineHeight: 0 }}>
                <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                    <path d="M0 60L48 55C96 50 192 40 288 35C384 30 480 30 576 33.3C672 36.7 768 43.3 864 45C960 46.7 1056 43.3 1152 38.3C1248 33.3 1344 26.7 1392 23.3L1440 20V60H1392C1344 60 1248 60 1152 60C1056 60 960 60 864 60C768 60 672 60 576 60C480 60 384 60 288 60C192 60 96 60 48 60H0Z" fill="#f8fafc" />
                </svg>
            </div>
        </section>
    );
};

export default PageHeader;
