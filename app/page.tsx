'use client';

import React, { useState, useEffect, useCallback } from 'react';
import QuantumCircuit from './components/QuantumCircuit';
import {
  PROFILE,
  RESEARCH,
  EDUCATION,
  TEACHING,
  ORGANIZATIONS,
  HONORS,
  SKILLS,
  type LogoConfig,
  type PortfolioItemData,
} from './data';

// ==========================================
// 1. HELPER & IKON
// ==========================================
const getBadgeStyles = (type = 'neutral') => {
  switch (type) {
    case 'blue': return 'bg-indigo-50 text-indigo-700 border-indigo-200/60';
    case 'purple': return 'bg-violet-50 text-violet-700 border-violet-200/60';
    case 'emerald': return 'bg-emerald-50 text-emerald-700 border-emerald-200/60';
    default: return 'bg-slate-100 text-slate-600 border-slate-200/60';
  }
};

const MailIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
  </svg>
);

const GitHubIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
);

const DocIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m.75 12 3 3m0 0 3-3m-3 3v-6m-1.5-9H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
  </svg>
);

// alt kosong: nama institusinya sudah tertulis di judul tepat di bawah logo
const InstitutionLogo = ({ logo, className }: { logo: LogoConfig; className: string }) => (
  <img src={logo.src} alt="" width={logo.width} height={logo.height} className={`w-auto h-auto ${className}`} />
);

// ==========================================
// 2. REUSABLE PORTFOLIO CARD COMPONENT
// ==========================================
interface PortfolioCardProps {
  item: PortfolioItemData;
  onOpen: (item: PortfolioItemData) => void;
}

function PortfolioCard({ item, onOpen }: PortfolioCardProps) {
  const { title, subtitle, date, description, badge, logo, links = [], images = [] } = item;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpen(item);
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onOpen(item)}
      onKeyDown={handleKeyDown}
      className="group relative h-full bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:border-cyan-300/70 hover:shadow-[0_8px_30px_-12px_rgba(34,211,238,0.35)] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-cyan-500 transition-all duration-200 p-5 md:p-6 cursor-pointer overflow-hidden"
    >
      {/* Garis aksen atas saat hover */}
      <span className="absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-cyan-400 via-indigo-500 to-violet-500 opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="flex flex-col sm:flex-row gap-5 items-start">
        {images.length > 0 && (
          <div className="w-full sm:w-24 aspect-video sm:aspect-square shrink-0 rounded-xl overflow-hidden border border-slate-200/60 bg-slate-50">
            <img
              src={images[0]}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              loading="lazy"
            />
          </div>
        )}

        <div className="flex-1 w-full min-w-0">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1 min-w-0">
              {/* Tinggi baris tetap agar judul antar kartu sejajar walau rasio logonya berbeda */}
              {logo && (
                <div className="h-10 mb-3 flex items-center">
                  <InstitutionLogo logo={logo} className="max-h-10 max-w-40" />
                </div>
              )}
              {badge && (
                <span className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md font-mono border ${getBadgeStyles(badge.type)}`}>
                  {badge.text}
                </span>
              )}
              <h3 className="font-semibold text-slate-900 text-base md:text-lg group-hover:text-indigo-600 transition-colors leading-snug">
                {title}
              </h3>
              {subtitle && <p className="text-slate-600 text-sm">{subtitle}</p>}
              {date && <p className="text-xs font-mono text-slate-400 pt-0.5">{date}</p>}
            </div>
            <span className="text-slate-300 group-hover:text-indigo-600 transition-colors shrink-0 self-start mt-0.5" aria-hidden="true">
              <svg className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
              </svg>
            </span>
          </div>

          {description && (
            <p className="text-sm text-slate-600 leading-relaxed mt-3 line-clamp-2">{description}</p>
          )}

          {links.length > 0 && (
            <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-2">
              {links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  onKeyDown={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 text-xs font-mono bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-indigo-600 px-2.5 py-1 rounded-md border border-slate-200/60 transition-all"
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
function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 text-sm md:text-base text-slate-700 list-none pl-0">
      {items.map((bullet) => (
        <li key={bullet} className="flex items-start gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-500 mt-2.5 shrink-0 shadow-[0_0_8px_rgba(34,211,238,0.7)]" />
          <span className="leading-relaxed">{bullet}</span>
        </li>
      ))}
    </ul>
  );
}

interface PortfolioModalProps {
  item: PortfolioItemData | null;
  onClose: () => void;
}

function PortfolioModal({ item, onClose }: PortfolioModalProps) {
  // Index direset otomatis karena modal dirender dengan key = item.id
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  // Foto portrait ditampilkan utuh (contain + latar blur); landscape memenuhi bingkai 4:3
  const [portraitSrcs, setPortraitSrcs] = useState<Record<string, boolean>>({});

  const imageCount = item?.images?.length ?? 0;

  const nextImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (imageCount > 0) setCurrentImgIndex((prev) => (prev + 1) % imageCount);
  };

  const prevImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (imageCount > 0) setCurrentImgIndex((prev) => (prev - 1 + imageCount) % imageCount);
  };

  // Shortcut keyboard + kunci scroll halaman saat modal terbuka
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (imageCount <= 1) return;
      if (e.key === 'ArrowRight') setCurrentImgIndex((prev) => (prev + 1) % imageCount);
      if (e.key === 'ArrowLeft') setCurrentImgIndex((prev) => (prev - 1 + imageCount) % imageCount);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, imageCount, onClose]);

  if (!item) return null;

  const currentSrc = item.images?.[currentImgIndex];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={item.title}>
      <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm animate-fade-in" onClick={onClose} />

      <div className="relative bg-white w-full max-w-2xl rounded-2xl border border-slate-200 shadow-2xl overflow-hidden z-10 animate-slide-up max-h-[90vh] flex flex-col">
        <span className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-cyan-400 via-indigo-500 to-violet-500 z-30" />

        <button onClick={onClose} aria-label="Close" className="absolute top-4 right-4 text-slate-500 hover:text-slate-800 p-2 rounded-full hover:bg-slate-100 transition-all z-30 shadow-sm bg-white/90 backdrop-blur-md">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="overflow-y-auto">
          {/* IMAGE SLIDER: foto utuh (contain) di atas latar blur foto yang sama */}
          {currentSrc && (
            <div className="relative group/slider w-full aspect-[4/3] bg-slate-900 overflow-hidden">
              {portraitSrcs[currentSrc] && (
                <img src={currentSrc} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover blur-2xl scale-110 opacity-60" />
              )}
              <img
                key={currentSrc}
                src={currentSrc}
                alt={`${item.title} ${currentImgIndex + 1}`}
                onLoad={(e) => {
                  const { naturalWidth, naturalHeight } = e.currentTarget;
                  if (naturalHeight > naturalWidth) setPortraitSrcs((prev) => ({ ...prev, [currentSrc]: true }));
                }}
                className={`relative w-full h-full animate-fade-in ${portraitSrcs[currentSrc] ? 'object-contain' : 'object-cover'}`}
              />

              {imageCount > 1 && (
                <>
                  <button
                    onClick={prevImg}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 shadow-md text-slate-700 hover:bg-indigo-600 hover:text-white transition-all z-20 md:opacity-0 md:group-hover/slider:opacity-100"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="3" stroke="currentColor">
                      <path d="M15.75 19.5L8.25 12l7.5-7.5" />
                    </svg>
                  </button>
                  <button
                    onClick={nextImg}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 shadow-md text-slate-700 hover:bg-indigo-600 hover:text-white transition-all z-20 md:opacity-0 md:group-hover/slider:opacity-100"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="3" stroke="currentColor">
                      <path d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                    </svg>
                  </button>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 px-3 py-1.5 rounded-full bg-black/30 backdrop-blur-md z-20">
                    {item.images!.map((src, i) => (
                      <div key={src} className={`h-1.5 rounded-full transition-all ${i === currentImgIndex ? 'w-4 bg-white' : 'w-1.5 bg-white/50'}`} />
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          <div className="p-6 md:p-8 space-y-5">
            <div>
              {item.logo && <InstitutionLogo logo={item.logo} className="max-h-14 max-w-56 mb-5" />}
              {item.badge && (
                <span className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md font-mono border mb-2 ${getBadgeStyles(item.badge.type)}`}>
                  {item.badge.text}
                </span>
              )}
              <h2 className="text-2xl md:text-3xl font-semibold text-slate-900 tracking-tight leading-snug pr-10">
                {item.title}
              </h2>
              {item.subtitle && <p className="text-slate-600 font-medium text-base mt-1">{item.subtitle}</p>}
              {item.date && <p className="text-xs font-mono text-slate-400 mt-1">{item.date}</p>}
            </div>

            {item.description && (
              <p className="text-sm md:text-base text-slate-600 leading-relaxed pt-4 border-t border-slate-100">
                {item.description}
              </p>
            )}

            {item.bullets && item.bullets.length > 0 && <BulletList items={item.bullets} />}

            {item.bulletGroups?.map((group) => (
              <div key={group.heading} className="pt-2">
                <h3 className="text-[11px] font-bold uppercase tracking-wider font-mono text-slate-400 mb-3">
                  {group.heading}
                </h3>
                <BulletList items={group.items} />
              </div>
            ))}

            {item.links && item.links.length > 0 && (
              <div className="pt-5 border-t border-slate-100 flex flex-wrap gap-2.5">
                {item.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-mono bg-slate-50 hover:bg-indigo-50 text-slate-600 hover:text-indigo-700 px-4 py-2 rounded-lg border border-slate-200/60 transition-all shadow-sm active:scale-95"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 4. LAYOUT: NAV, HERO, SECTION
// ==========================================
const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#research', label: 'Research' },
  { href: '#education', label: 'Education' },
  { href: '#teaching', label: 'Teaching' },
  { href: '#honors', label: 'Honors' },
  { href: '#skills', label: 'Skills' },
];

function Section({ id, index, title, children }: { id: string; index: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="flex items-center gap-4 mb-6">
        <span className="font-mono text-xs text-cyan-600 tabular-nums">{index}</span>
        <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-slate-900">{title}</h2>
        <span className="flex-1 h-px bg-linear-to-r from-slate-200 to-transparent" />
      </div>
      {children}
    </section>
  );
}

function HeroLink({ href, children, primary = false }: { href: string; children: React.ReactNode; primary?: boolean }) {
  const external = href.startsWith('http') || href.endsWith('.pdf');
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={
        primary
          ? 'inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-slate-900 shadow-[0_0_24px_-6px_rgba(103,232,249,0.6)] hover:bg-cyan-50 transition-colors'
          : 'inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-slate-200 hover:bg-white/10 hover:border-white/25 transition-colors'
      }
    >
      {children}
    </a>
  );
}

// ==========================================
// 5. MAIN PAGE
// ==========================================
export default function AcademicPortfolio() {
  const [activeModalItem, setActiveModalItem] = useState<PortfolioItemData | null>(null);

  const openModal = (item: PortfolioItemData) => setActiveModalItem(item);
  const closeModal = useCallback(() => setActiveModalItem(null), []);

  const renderCards = (items: PortfolioItemData[], twoCols = false) => (
    <div className={`grid grid-cols-1 gap-4 ${twoCols ? 'md:grid-cols-2' : ''}`}>
      {items.map((item) => (
        <PortfolioCard key={item.id} item={item} onOpen={openModal} />
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased font-sans selection:bg-cyan-100 selection:text-slate-900">

      {/* STICKY NAV */}
      <nav className="sticky top-0 z-40 bg-slate-950 border-b border-white/10">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <a href="#top" className="font-mono text-sm text-slate-200 hover:text-white tracking-tight">
            <span className="text-cyan-300">|</span>NH<span className="text-cyan-300">⟩</span>
          </a>
          <div className="hidden sm:flex items-center gap-6 text-sm text-slate-400">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-white transition-colors">{l.label}</a>
            ))}
          </div>
          <a href={PROFILE.cv} target="_blank" rel="noopener noreferrer" className="sm:hidden text-sm text-cyan-300 font-mono">CV ↗</a>
        </div>
      </nav>

      {/* HERO */}
      <header id="top" className="relative overflow-hidden bg-slate-950 text-white">
        <QuantumCircuit className="absolute inset-0 w-full h-full opacity-30 md:opacity-60" />
        {/* Glow + gradasi agar teks tetap terbaca di atas sirkuit */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(34,211,238,0.16),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(139,92,246,0.18),transparent_55%)]" />
        <div className="absolute inset-0 bg-linear-to-r from-slate-950 via-slate-950/80 to-slate-950/20" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-cyan-400/50 to-transparent" />

        <div className="relative max-w-5xl mx-auto px-6 pt-14 pb-16 md:pt-24 md:pb-24 flex flex-col-reverse md:flex-row md:items-center gap-10 md:gap-14">
          <div className="flex-1 md:flex-none md:max-w-xl">
            <p className="font-mono text-[11px] md:text-xs tracking-[0.2em] uppercase text-cyan-300/90">
              {PROFILE.tagline}
            </p>
            <h1 className="mt-4 text-5xl md:text-6xl font-semibold tracking-tight bg-linear-to-br from-white via-white to-cyan-200 bg-clip-text text-transparent">
              {PROFILE.name}
            </h1>
            <p className="mt-5 max-w-xl text-base md:text-lg text-slate-300 leading-relaxed">
              {PROFILE.headline}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {PROFILE.interests.map((interest) => (
                <span key={interest} className="rounded-full border border-cyan-300/20 bg-cyan-300/5 px-3 py-1 text-xs font-mono text-cyan-100/90">
                  {interest}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <HeroLink href={PROFILE.cv} primary><DocIcon /> Curriculum Vitae</HeroLink>
              <HeroLink href={`mailto:${PROFILE.email}`}><MailIcon /> Email</HeroLink>
              <HeroLink href={PROFILE.github}><GitHubIcon /> GitHub</HeroLink>
              <HeroLink href={PROFILE.linkedin}><LinkedInIcon /> LinkedIn</HeroLink>
            </div>
          </div>

          {/* Foto profil dengan cincin gradasi, di tengah ruang kanan (desktop) */}
          <div className="flex md:flex-1 md:justify-center">
            <div className="relative shrink-0">
              <div className="absolute -inset-3 rounded-full bg-linear-to-tr from-cyan-400 via-indigo-500 to-violet-500 opacity-40 blur-2xl" />
              <div className="relative rounded-full p-[3px] bg-linear-to-tr from-cyan-400 via-indigo-500 to-violet-500">
                <img
                  src={PROFILE.photo}
                  alt={`Portrait of ${PROFILE.name}`}
                  width={224}
                  height={224}
                  className="w-36 h-36 md:w-56 md:h-56 rounded-full object-cover border-4 border-slate-950"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-5xl mx-auto px-6 py-16 md:py-20 space-y-16 md:space-y-20">

        <Section id="about" index="01" title="About">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <p className="md:col-span-2 text-slate-700 leading-relaxed text-base md:text-lg">
              {PROFILE.about}
            </p>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider font-mono text-slate-400 mb-3">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Currently
              </p>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {PROFILE.now.map((line) => (
                  <li key={line} className="leading-snug">{line}</li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section id="research" index="02" title="Research Experience">
          {renderCards(RESEARCH)}
        </Section>

        <Section id="education" index="03" title="Education">
          {renderCards(EDUCATION, true)}
        </Section>

        <Section id="teaching" index="04" title="Teaching & Memberships">
          {renderCards([...TEACHING, ...ORGANIZATIONS], true)}
        </Section>

        <Section id="honors" index="05" title="Honors">
          {renderCards(HONORS, true)}
        </Section>

        <Section id="skills" index="06" title="Skills">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {SKILLS.map((item) => (
              <div key={item.title} className="group p-4 bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:border-cyan-300/70 transition-colors">
                <span className="block text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider mb-1 group-hover:text-cyan-600 transition-colors">{item.title}</span>
                <p className="text-sm text-slate-800">{item.tech}</p>
              </div>
            ))}
          </div>
        </Section>
      </main>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-400">
        <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
          <p>© 2026 {PROFILE.name} · Last update {PROFILE.lastUpdate}</p>
          <div className="flex items-center gap-5">
            <a href={`mailto:${PROFILE.email}`} className="hover:text-white transition-colors">{PROFILE.email}</a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-white transition-colors"><GitHubIcon /></a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-white transition-colors"><LinkedInIcon /></a>
          </div>
        </div>
      </footer>

      <PortfolioModal
        key={activeModalItem?.id ?? 'none'}
        item={activeModalItem}
        onClose={closeModal}
      />
    </div>
  );
}
