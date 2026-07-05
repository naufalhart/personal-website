// components/PortfolioCard.tsx
import React from 'react';
import Link from 'next/link';

interface ExternalLink {
  label: string; // Contoh: "DOI", "GitHub", "PDF"
  url: string;
}

interface PortfolioCardProps {
  href: string;          // Halaman detail internal Next.js (misal: '/publications/quantum')
  title: string;         // Judul utama elemen
  subtitle?: string;     // Sub-judul atau instansi (Opsional)
  date?: string;         // Periode waktu (Opsional)
  description?: string;  // Deskripsi teks (Opsional)
  bullets?: string[];    // Poin-poin list (Opsional)
  badge?: {              // Label penanda kecil di atas (Opsional)
    text: string;
    type?: 'blue' | 'purple' | 'emerald' | 'neutral';
  };
  links?: ExternalLink[]; // Array link eksternal dinamis
}

export default function PortfolioCard({
  href,
  title,
  subtitle,
  date,
  description,
  bullets,
  badge,
  links = []
}: PortfolioCardProps) {
  
  const getBadgeStyles = (type = 'neutral') => {
    switch (type) {
      case 'blue': return 'bg-blue-50 text-blue-700 border-blue-200/50';
      case 'purple': return 'bg-purple-50 text-purple-700 border-purple-200/50';
      case 'emerald': return 'bg-emerald-50 text-emerald-700 border-emerald-200/50';
      default: return 'bg-neutral-100 text-neutral-600 border-neutral-200/50';
    }
  };

  const renderLinkIcon = (label: string) => {
    const lowerLabel = label.toLowerCase();
    if (lowerLabel.includes('doi')) {
      return (
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244" />
        </svg>
      );
    }
    if (lowerLabel.includes('github') || lowerLabel.includes('code')) {
      return (
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
        </svg>
      );
    }
    return (
      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244" />
      </svg>
    );
  };

  return (
    <div className="group block bg-white rounded-xl border border-neutral-200/80 shadow-xs hover:border-neutral-300 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 p-5 md:p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          {badge && (
            <span className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md font-mono border ${getBadgeStyles(badge.type)}`}>
              {badge.text}
            </span>
          )}
          <Link href={href} className="block group/title">
            <h3 className="font-medium text-neutral-900 text-base md:text-lg group-hover/title:text-blue-600 transition-colors">
              {title}
            </h3>
          </Link>
          {subtitle && <p className="text-neutral-600 text-sm">{subtitle}</p>}
          {date && <p className="text-xs font-mono text-neutral-400">{date}</p>}
        </div>
        <Link href={href} className="text-neutral-400 group-hover:text-blue-600 p-1.5 rounded-lg transition-colors shrink-0 flex items-center gap-0.5 text-xs font-mono">
          Detail 
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
          </svg>
        </Link>
      </div>

      {description && <p className="text-sm text-neutral-600 leading-relaxed mt-3">{description}</p>}

      {bullets && bullets.length > 0 && (
        <ul className="mt-4 space-y-2 text-sm text-neutral-600 list-none pl-0">
          {bullets.map((bullet, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-500 mt-2 shrink-0" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      )}

      {links.length > 0 && (
        <div className="mt-4 pt-3 border-t border-neutral-100 flex flex-wrap gap-2">
          {links.map((link, idx) => (
            <a
              key={idx}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono bg-neutral-50 hover:bg-neutral-100 text-neutral-500 hover:text-blue-600 px-2.5 py-1 rounded-md border border-neutral-200/60 transition-all"
            >
              {renderLinkIcon(link.label)}
              {link.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}