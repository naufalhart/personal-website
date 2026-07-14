'use strict';
'use client';

import React, { useState, useEffect } from 'react';

// ==========================================
// 1. DEFINISI INTERFACE / DATA TYPE
// ==========================================
interface ExternalLink {
  label: string;
  url: string;
}

interface BadgeConfig {
  text: string;
  type?: 'blue' | 'purple' | 'emerald' | 'neutral';
}

interface PortfolioItemData {
  id: string;
  title: string;
  subtitle?: string;
  date?: string;
  description?: string;
  bullets?: string[];
  badge?: BadgeConfig;
  links?: ExternalLink[];
  images?: string[]; // Diubah menjadi array untuk mendukung banyak foto
}

// ==========================================
// 2. REUSABLE PORTFOLIO CARD COMPONENT
// ==========================================
interface PortfolioCardProps extends Omit<PortfolioItemData, 'id'> {
  onClick: () => void;
}

function PortfolioCard({
  title,
  subtitle,
  date,
  description,
  badge,
  links = [],
  images = [],
  onClick
}: PortfolioCardProps) {
  
  const getBadgeStyles = (type = 'neutral') => {
    switch (type) {
      case 'blue': return 'bg-blue-50 text-blue-700 border-blue-200/50';
      case 'purple': return 'bg-purple-50 text-purple-700 border-purple-200/50';
      case 'emerald': return 'bg-emerald-50 text-emerald-700 border-emerald-200/50';
      default: return 'bg-neutral-100 text-neutral-600 border-neutral-200/50';
    }
  };

  return (
    <div 
      onClick={onClick}
      className="group block bg-white rounded-xl border border-neutral-200/80 shadow-xs hover:border-neutral-300 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 p-5 md:p-6 cursor-pointer overflow-hidden"
    >
      <div className="flex flex-col sm:flex-row gap-5 items-start">
        {/* Thumbnail: Mengambil gambar pertama dari array */}
        {images.length > 0 && (
          <div className="w-full sm:w-24 aspect-square shrink-0 rounded-lg overflow-hidden border border-neutral-200/60 bg-neutral-50 relative">
            <img 
              src={images[0]} 
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              loading="lazy"
            />
          </div>
        )}

        <div className="flex-1 space-y-1 w-full">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              {badge && (
                <span className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md font-mono border ${getBadgeStyles(badge.type)}`}>
                  {badge.text}
                </span>
              )}
              <h3 className="font-medium text-neutral-900 text-base md:text-lg group-hover:text-blue-600 transition-colors leading-snug">
                {title}
              </h3>
              {subtitle && <p className="text-neutral-600 text-sm mt-0.5">{subtitle}</p>}
              {date && <p className="text-xs font-mono text-neutral-400 mt-1">{date}</p>}
            </div>
            <span className="text-neutral-400 group-hover:text-blue-600 p-1.5 rounded-lg transition-colors shrink-0 flex items-center gap-0.5 text-xs font-mono self-start">
              Detail 
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
              </svg>
            </span>
          </div>

          {description && (
            <p className="text-sm text-neutral-600 leading-relaxed mt-2 line-clamp-2">{description}</p>
          )}

          {links.length > 0 && (
            <div className="mt-4 pt-3 border-t border-neutral-100 flex flex-wrap gap-2">
              {links.map((link, idx) => (
                <a
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 text-xs font-mono bg-neutral-50 hover:bg-neutral-100 text-neutral-500 hover:text-blue-600 px-2.5 py-1 rounded-md border border-neutral-200/60 transition-all"
                >
                    {link.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 3. DINAMIS MODAL DENGAN IMAGE SLIDER
// ==========================================
interface PortfolioModalProps {
  item: PortfolioItemData | null;
  onClose: () => void;
}

function PortfolioModal({ item, onClose }: PortfolioModalProps) {
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  // Reset index saat ganti item modal
  useEffect(() => {
    setCurrentImgIndex(0);
  }, [item]);

  // Navigasi Slider
  const nextImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (item?.images) {
      setCurrentImgIndex((prev) => (prev + 1) % item.images!.length);
    }
  };

  const prevImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (item?.images) {
      setCurrentImgIndex((prev) => (prev - 1 + item.images!.length) % item.images!.length);
    }
  };

  // Shortcut Keyboard
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!item?.images || item.images.length <= 1) return;
      if (e.key === 'ArrowRight') setCurrentImgIndex((prev) => (prev + 1) % item.images!.length);
      if (e.key === 'ArrowLeft') setCurrentImgIndex((prev) => (prev - 1 + item.images!.length) % item.images!.length);
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const getBadgeStyles = (type = 'neutral') => {
    switch (type) {
      case 'blue': return 'bg-blue-50 text-blue-700 border-blue-200/50';
      case 'purple': return 'bg-purple-50 text-purple-700 border-purple-200/50';
      case 'emerald': return 'bg-emerald-50 text-emerald-700 border-emerald-200/50';
      default: return 'bg-neutral-100 text-neutral-600 border-neutral-200/50';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-neutral-900/60 backdrop-blur-xs transition-opacity animate-fade-in" onClick={onClose} />

      <div className="relative bg-white w-full max-w-2xl rounded-2xl border border-neutral-200 shadow-2xl p-6 md:p-8 overflow-hidden z-10 animate-slide-up max-h-[90vh] flex flex-col">
        
        {/* Tombol Close */}
        <button onClick={onClose} className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-600 p-2 rounded-full hover:bg-neutral-100 transition-all z-30 shadow-sm bg-white/80 backdrop-blur-md">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="overflow-y-auto pr-1 space-y-6 custom-scrollbar">
          
          {/* IMAGE SLIDER SECTION */}
          {item.images && item.images.length > 0 && (
            <div className="relative group/slider w-full h-64 md:h-80 rounded-xl overflow-hidden bg-neutral-100 border border-neutral-200/60 shadow-inner">
              <img 
                src={item.images[currentImgIndex]} 
                alt={`${item.title} ${currentImgIndex + 1}`}
                className="w-full h-full object-cover transition-opacity duration-300"
              />

              {/* Tombol Navigasi Slider (Hanya muncul jika > 1 foto) */}
              {item.images.length > 1 && (
                <>
                  {/* Tombol Kiri (Prev) */}
                  <button 
                    onClick={prevImg} 
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/95 shadow-md text-neutral-700 hover:bg-blue-600 hover:text-white transition-all z-20 block md:opacity-0 md:group-hover/slider:opacity-100"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="3" stroke="currentColor">
                      <path d="M15.75 19.5L8.25 12l7.5-7.5" />
                    </svg>
                  </button>
                  
                  {/* Tombol Kanan (Next) */}
                  <button 
                    onClick={nextImg} 
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/95 shadow-md text-neutral-700 hover:bg-blue-600 hover:text-white transition-all z-20 block md:opacity-0 md:group-hover/slider:opacity-100"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="3" stroke="currentColor">
                      <path d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                    </svg>
                  </button>
                  
                  {/* Indikator Titik Slider */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 px-3 py-1.5 rounded-full bg-black/20 backdrop-blur-md z-20">
                    {item.images.map((_, i) => (
                      <div key={i} className={`h-1.5 rounded-full transition-all ${i === currentImgIndex ? 'w-4 bg-white' : 'w-1.5 bg-white/50'}`} />
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {/* TEXT CONTENT AREA */}
          <div className="space-y-4">
            <div>
              {item.badge && (
                <span className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md font-mono border mb-2 ${getBadgeStyles(item.badge.type)}`}>
                  {item.badge.text}
                </span>
              )}
              <h2 className="text-2xl md:text-3xl font-semibold text-neutral-900 tracking-tight leading-snug">
                {item.title}
              </h2>
              {item.subtitle && <p className="text-neutral-600 font-medium text-base mt-1">{item.subtitle}</p>}
              {item.date && <p className="text-xs font-mono text-neutral-400 mt-1">{item.date}</p>}
            </div>

            {item.description && (
              <p className="text-sm md:text-base text-neutral-600 leading-relaxed pt-4 border-t border-neutral-100">
                {item.description}
              </p>
            )}

            {item.bullets && item.bullets.length > 0 && (
              <ul className="space-y-3 text-sm md:text-base text-neutral-700 list-none pl-0">
                {item.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="h-2 w-2 rounded-full bg-blue-500 mt-2 shrink-0 shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
                    <span className="leading-relaxed">{bullet}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* EXTERNAL LINKS FOOTER */}
        {item.links && item.links.length > 0 && (
          <div className="mt-8 pt-5 border-t border-neutral-100 flex flex-wrap gap-2.5">
            {item.links.map((link, idx) => (
              <a
                key={idx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-2 text-xs font-mono bg-neutral-50 hover:bg-blue-50 text-neutral-600 hover:text-blue-700 px-4 py-2 rounded-lg border border-neutral-200/60 transition-all shadow-sm active:scale-95"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244" />
                </svg>
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// 4. MAIN ACADEMIC PORTFOLIO COMPONENT
// ==========================================
export default function AcademicPortfolio() {
  const [activeModalItem, setActiveModalItem] = useState<PortfolioItemData | null>(null);

  const openModal = (item: PortfolioItemData) => setActiveModalItem(item);
  const closeModal = () => setActiveModalItem(null);

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-800 antialiased font-sans selection:bg-blue-50 selection:text-blue-700">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-40 bg-gradient-to-b from-blue-50/40 via-transparent to-transparent pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-6 py-12 md:py-20">
        
        {/* HEADER SECTION */}
        <header className="border-b border-neutral-200 pb-8 mb-12">
          <div className="flex flex-col md:flex-row md:justify-between md:items-baseline gap-4">
            <div>
              <h1 className="text-4xl font-semibold tracking-tight text-neutral-900">Naufal Hartono</h1>
              <p className="text-lg text-neutral-600 mt-2 font-mono">Computer Science Undergraduate</p>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-neutral-600 font-mono">
              <a href="mailto:naufalhartono@ieee.org" className="flex items-center gap-1.5 hover:text-blue-600 transition-colors group">
                <svg className="w-4 h-4 text-neutral-400 group-hover:text-blue-600 transition-colors" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                </svg>
                naufalhartono@ieee.org
              </a>
              <a href="https://github.com/naufalhart" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-blue-600 transition-colors group">
                <svg className="w-4 h-4 text-neutral-400 group-hover:text-blue-600 transition-colors" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
                </svg>
                github.com/naufalhart
              </a>
              <a href="https://www.linkedin.com/in/naufal-hartono-805a9b2a7/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-blue-600 transition-colors group">
                <svg className="w-4 h-4 text-neutral-400 group-hover:text-blue-600 transition-colors" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
                </svg>
                LinkedIn
              </a>
              <a href="/cv.pdf" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-blue-600 transition-colors group">
                <svg className="w-4 h-4 text-neutral-400 group-hover:text-blue-600 transition-colors" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                </svg>
                <span>Curriculum Vitae</span>
              </a>
            </div>
          </div>

          {/* Research Interests Brief */}
          <div className="group mt-8 bg-white p-4 rounded-xl border border-purple-200/80 shadow-xs hover:border-neutral-300 hover:shadow-md transition-all duration-200 cursor-default">
            <h2 className="text-[11px] font-bold uppercase tracking-wider font-mono mb-2 flex items-center gap-2 text-purple-600 transition-colors">
              <svg className="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.429 9.75 2.25 12l4.179 2.25m-4.179-2.25 8.179-4.417m-8.179 4.417 8.179 4.417m11.572-4.417-4.179-2.25m4.179 2.25-4.179 2.25m4.179-2.25-8.179-4.417m8.179 4.417-8.179 4.417M12 4.958 19.82 9.18 12 13.403 4.18 9.18 12 4.958Zm0 8.445 7.82 4.222L12 21.847 4.18 17.625l7.82-4.222Z" />
              </svg>
              Research Interests
            </h2>
            <p className="text-neutral-700 leading-relaxed text-sm md:text-base">
              Quantum computing, quantum information theory, and theoretical computer science.
            </p>
          </div>
        </header>

        {/* MAIN CONTENT */}
        <main className="space-y-12">
          
          {/* EDUCATION SECTION */}
          <section>
            <h2 className="text-lg font-medium text-neutral-900 mb-6 flex items-center gap-2 border-b border-neutral-200 pb-2">
              <svg className="w-5 h-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.57 50.57 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
              </svg>
              Education
            </h2>
            <div className="grid grid-cols-1 gap-4">
              <PortfolioCard
                title="OTH Regensburg, Germany"
                subtitle="Semester Exchange in Informatics and Mathematics"
                date="Mar. 2026 – Jul. 2026"
                description="Course taken: Quantum Computing, Information Security, Mathematics for Engineers 2, Web Technology Project"
                images={["oth3.jpeg"]}
                onClick={() => openModal({
                  id: 'oth',
                  title: "OTH Regensburg, Germany",
                  subtitle: "Semester Exchange in Informatics and Mathematics",
                  date: "Mar. 2026 – Jul. 2026",
                  description: "Completed an academic international exchange semester in Bavaria, Germany. Knowledge learned from the time in Technische Hochschule include:",
                  bullets: [
                    "Quantum Computing: Studied the mathematical foundations, quantum gates, superposition, quantum entanglement, and circuit design principles.",
                    "Cryptography: Analyzed symmetric, asymmetric encryption protocols, and Elliptic Curve mathematics.",
                    "Linear Algebra & Calculus II: Explored technical vector space models and mathematical foundations required for quantum theory."
                  ],
                  images: ["oth3.jpeg", "oth1.JPEG", "oth2.JPEG"]
                })}
              />

              <PortfolioCard
                title="Universiti Putra Malaysia, Malaysia"
                subtitle="B. Sc. in Computer Science"
                date="Oct. 2024 - Present"
                description="CGPA: 3.740"
                images={["upm3.jpg"]}
                onClick={() => openModal({
                  id: 'upm',
                  title: "Universiti Putra Malaysia",
                  subtitle: "B.Sc. in Computer Science",
                  date: "Oct. 2024 - Present",
                  description: "Course taken:",
                  bullets: [
                    "CCS3003 Discrete Structure (4.00 / 4.00)",
                    "CCS3100 Problem Solving and Programming Concept (4.00 / 4.00)",
                    "CCS3101 Object-Oriented Programming (4.00 / 4.00)",
                    "CCS3200 Computer Organization and Architecture (3.50 / 4.00)",
                    "CND3200 Computer Network and Communication (4.00 / 4.00)",
                    "SSW4202 Ethics in Computing (4.00 / 4.00)",
                    "CCS3104 Advanced Programming (4.00 / 4.00)",
                    "CCS3202 Data Structure and Algorithm (3.50 / 4.00)",
                    "CCS3300 Operating Systems (4.00 / 4.00)",
                    "CCS34000 Database Principles (4.00 / 4.00)",
                    "SSW3001 Software Engineering (4.00 / 4.00)",
                  ],
                  images: ["upm3.jpg", "upm2.JPEG", "upm1.JPEG"]
                })}
              />
            </div>
          </section>

          {/* PUBLICATIONS SECTION */}
          <section>
            <h2 className="text-lg font-medium text-neutral-900 mb-6 flex items-center gap-2 border-b border-neutral-200 pb-2">
              <svg className="w-5 h-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
              </svg>
              Publications
            </h2>
            <div className="grid grid-cols-1 gap-4">
              <PortfolioCard
                badge={{ text: "Independent Article", type: "emerald" }}
                title="Experimental Analysis of Bell State Quantum Entanglement Under Quantum Hardware Noise"
                date="Jul. 2026"
                description="An analytical paper investigating the behavior of quantum computer state during entanglement phenomena by replicating real quantum hardware."
                links={[{ label: "Online Available", url: "https://doi.org/10.5281/zenodo.21335472" }]}
                images={["research1.png"]}
                onClick={() => openModal({
                  id: 'pub-quantum',
                  badge: { text: "Independent Article", type: "emerald" },
                  title: '"Experimental Analysis of Bell State Quantum Entanglement Under Quantum Hardware Noise"',
                  date: "Jul. 2026",
                  description: "This independent research article provides an structured review of quantum entanglement dynamics, analyzing how Bell states, superposition, and quantum correlation act as the fundamental power source driving computational speedups in quantum hardware systems.",
                  bullets: [
                    "Author: Naufal Hartono",
                    "Framework: Explores structural algorithms and state space models.",
                    "Open-access indexing available via Zenodo repository infrastructure."
                  ],
                  links: [{ label: "DOI Digital Identifier", url: "https://doi.org/10.5281/zenodo.21335472" }],
                  images: ["research1.png", "research2.png", "research3.png", "research4.png"]
                })}
              />

              <PortfolioCard
                badge={{ text: "Independent Book", type: "emerald" }}
                title="Telecommunication and Network Technology: A Student Perspective"
                date="Jun. 2026"
                description="A structured set of lecture-based notes developed during my study of CND3200 (Computer Network and Communication)."
                links={[{ label: "Online Available", url: "https://doi.org/10.5281/zenodo.21202180" }]}
                images={["teleco1.png"]}
                onClick={() => openModal({
                  id: 'pub-tele',
                  badge: { text: "Independent Book", type: "emerald" },
                  title: "Telecommunication and Network Technology",
                  date: "Jun. 2026",
                  description: "A comprehensive reference book detailing theoretical foundations and engineering parameters across telecommunication layers and computer network routing technologies. Topics covered include:",
                  bullets: [
                    "Fundamentals of telecommunication and network structures",
                    "OSI model and layered communication systems",
                    "Signal processing basics",
                    "Multiplexing techniques (FDM, WDM, TDM)",
                    "Data link layer concepts (flow, error, access control)",
                    "Error detection and correction",
                    "LAN, wireless networks, Bluetooth",
                    "Network layer concepts (IPv4, subnetting, routing)",
                    "Transport layer fundamentals"
                  ],
                  links: [{ label: "DOI Link", url: "https://doi.org/10.5281/zenodo.21202180" }],
                  images: ["teleco1.png", "teleco2.png"]
                })}
              />
            </div>
          </section>

          {/* RESEARCH EXPERIENCE SECTION */}
          <section>
            <h2 className="text-lg font-medium text-neutral-900 mb-6 flex items-center gap-2 border-b border-neutral-200 pb-2">
              <svg className="w-5 h-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
              </svg>
              Research Experience
            </h2>
            <PortfolioCard
              badge={{ text: "Independent Research", type: "emerald" }}
              title="Investigation of Bell State Fidelity using IBM Quantum Hardware"
              date="Jul. 2026"
              description="Empirical project analyzing state noise and fidelity distributions on absolute quantum computer via IBM quantum simulator."
              links={[{ label: "GitHub Repository", url: "https://github.com/naufalhart/quantum/tree/main/What%20does%20Quantum%20Entanglement%20do%20to%20Quantum%20Computers" }, { label: "DOI Link", url: "https://doi.org/10.5281/zenodo.21327776" }]}
              images={["quantum1.png"]}
              onClick={() => openModal({
                id: 'res-bell',
                badge: { text: "Independent Research", type: "blue" },
                title: "Investigation of Bell State Fidelity using IBM Quantum Hardware",
                date: "Jul. 2026",
                description: "An empirical investigation analyzing environmental decoherence and quantum gate noise inside actual quantum processing units (QPUs).",
                bullets: [
                  "Designed and compiled parametrized Bell-state circuits within the IBM Qiskit orchestration framework.",
                  "Executed hardware experiments across diverse topologies including simulators, noise models, and physical superconducting chips.",
                  "Processed statistical data outputs, evaluated error distributions, and mapped state fidelity graphs.",
                  "Assembled structural documentation using LaTeX notation rules."
                ],
                links: [{ label: "GitHub Repository", url: "https://github.com/naufalhart" }],
                images: ["quantum1.png"]
              })}
            />
          </section>

          {/* TECHNICAL SKILLS (STATIC) */}
          <section>
            <h2 className="text-lg font-medium text-neutral-900 mb-6 flex items-center gap-2 border-b border-neutral-200 pb-2">
              <svg className="w-5 h-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
              </svg>
              Technical Skills
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm font-mono">
              {[
                { title: "Languages", tech: "Java, Python" },
                { title: "Quantum", tech: "Qiskit" },
                { title: "Scientific Computing", tech: "Matlab" },
                { title: "Tools", tech: "Git, LaTeX" }
              ].map((item) => (
                <div key={item.title} className="group p-4 bg-white rounded-xl border border-neutral-200/80 shadow-xs hover:border-neutral-300 hover:shadow-md transition-all duration-200 cursor-default">
                  <span className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-0.5 group-hover:text-blue-600 transition-colors">{item.title}</span>
                  <p className="text-neutral-800">{item.tech}</p>
                </div>
              ))}
            </div>
          </section>

          {/* TEACHING EXPERIENCE */}
          <section>
            <h2 className="text-lg font-medium text-neutral-900 mb-6 flex items-center gap-2 border-b border-neutral-200 pb-2">
              <svg className="w-5 h-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
              </svg>
              Teaching Experience
            </h2>
            <PortfolioCard
              badge={{ text: "Volunteer", type: "emerald" }}
              title="CCS3200 Discrete Structure"
              date="Jan. 2026"
              description="Conducted rigorous final exam preparation tutorials covering boolean gates, inductive proofs, and permutations."
              images={["teaching1.jpeg"]}
              onClick={() => openModal({
                id: 'teach-discrete',
                badge: { text: "Volunteer", type: "emerald" },
                title: "CCS3200 Discrete Structure",
                date: "Jan. 2026",
                description: "Organized and facilitated dedicated review and problem-solving workshops for freshman computer science students prior to final evaluation blocks.",
                bullets: [
                  "Revisited propositional logic, gate circuits, and structural mathematical induction.",
                  "Solved complex tracking structures across graphs, network permutations, combinatorics, and state diagrams."
                ],
                images: ["teaching1.jpeg", "teaching2.JPEG"]
              })}
            />
          </section>

          {/* TWO COLUMN ROW: HONORS & ORGANIZATIONS */}
            <section>
              <h2 className="text-lg font-medium text-neutral-900 mb-4 flex items-center gap-2 border-b border-neutral-200 pb-2">
                <svg className="w-5 h-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 0 0 3-3V7.875a3 3 0 0 0-3-3h-9a3 3 0 0 0-3 3v7.875a3 3 0 0 0 3 3m9 0v-1.5m-9 1.5v-1.5m9 0h-9m9 0V22.5m-9-1.5V22.5m9-6v-3h3.375a1.125 1.125 0 0 1 1.125 1.125v1.5a1.125 1.125 0 0 1-1.125 1.125H16.5ZM7.5 16.5h-3.375A1.125 1.125 0 0 1 3 15.375v-1.5a1.125 1.125 0 0 1 1.125-1.125H7.5v3Zm2.25-10.5a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0ZM18.75 6a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0ZM12 12.75a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
                </svg>
                Honors
              </h2>
              <div className="grid grid-cols-1 gap-4">
                <PortfolioCard
                  title="Dean's List Award"
                  subtitle="3rd Semester (GPA: 3.833)"
                  date="Honoured Mar. 2026, Received -"
                  images={["DeanList3.JPEG"]}
                  onClick={() => openModal({
                    id: 'hon-deans',
                    title: "Dean's List Award",
                    subtitle: "Faculty of Computer Science and Information Technology",
                    date: "2025",
                    description: "Awarded academic excellence honors consecutively during the third semester at Universiti Putra Malaysia for maintaining an active outstanding GPA.",
                    images: ["DeanList3.JPEG"]
                  })}
                />

                <PortfolioCard
                title="Dean's List Award"
                subtitle="2nd Semester (GPA: 3.805)"
                date="Honoured Sep 2025, Received Nov. 2026"
                images={["upm1.JPEG"]}
                onClick={() => openModal({
                  id: 'hon-deans',
                  title: "Dean's List Award",
                  subtitle: "Faculty of Computer Science and Information Technology",
                  date: "2025",
                  description: "Awarded academic excellence honors consecutively during the second semester at Universiti Putra Malaysia for maintaining an active outstanding GPA.",
                  images: ["upm1.JPEG"]
                })}
              />
              </div>
            </section>

            <section>
              <h2 className="text-lg font-medium text-neutral-900 mb-4 flex items-center gap-2 border-b border-neutral-200 pb-2">
                <svg className="w-5 h-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9s2.015-9 4.5-9m0 0a9.015 9.015 0 0 1 8.716 6.747M12 3a9.015 9.015 0 0 0-8.716 6.747M12 9h.008v.008H12V9Zm6 0h.008v.008H18V9ZM6 9h.008v.008H6V9Z" />
                </svg>
                Organizations
              </h2>
              <PortfolioCard
                title="Undergraduate Member"
                subtitle="IEEE Computer Society"
                date="Jun. 2025 – Present"
                images={["/images/ieee.jpg"]}
                onClick={() => openModal({
                  id: 'org-ieee',
                  title: "Undergraduate Member",
                  subtitle: "IEEE Computer Society",
                  date: "Jun. 2025 – Present",
                  description: "",
                  images: ["/images/ieee.jpg"]
                })}
              />
            </section>

        </main>

        {/* FOOTER */}
        <footer className="mt-20 pt-6 border-t border-neutral-200 text-center text-xs font-mono text-neutral-400">
          <p>Last update: 6 Jul. 2026</p>
        </footer>

        {/* REUSABLE DYNAMIC MODAL LAYER */}
        <PortfolioModal 
          item={activeModalItem} 
          onClose={closeModal} 
        />

      </div>
    </div>
  );
}