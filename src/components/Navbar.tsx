import { useEffect, useState } from 'react';
import { Check, Copy, Menu, X } from 'lucide-react';
import { NAV_LINKS, REFERENCES } from '../data/caseStudyData';

interface NavbarProps {
  activeSection: string;
  scrollProgress: number;
}

export default function Navbar({ activeSection, scrollProgress }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleCopyCitations = async () => {
    const text = REFERENCES.map((r) => `${r.id}. ${r.fullApa}`).join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <header className="bg-white border-b border-[#E6E2DC]">
      {/* Subtle 2px reading progress indicator */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-transparent pointer-events-none"
      >
        <div
          className="h-full transition-[width] duration-150"
          style={{
            width: `${Math.round(scrollProgress * 100)}%`,
            backgroundColor: '#17594A',
          }}
        />
      </div>

      {/* Tingkat 1: Bar Utilitas Atas (Tipis, 3 Kolom) */}
      <div className="bg-[#FAF9F7] border-b border-[#E6E2DC]">
        <div className="mx-auto max-w-[1120px] px-4 sm:px-6 py-2 grid grid-cols-1 md:grid-cols-3 items-center gap-2 text-xs text-[#595959]">
          <div className="text-center md:text-left whitespace-nowrap">
            Studi Kasus Fintech · 41 Sumber APA
          </div>
          <div className="text-center uppercase tracking-[0.14em] text-[11px] font-medium text-[#1F1F1F]">
            STUDI KASUS PERBANKAN DIGITAL · AMERIKA SERIKAT
          </div>
          <div className="flex items-center justify-center md:justify-end gap-4">
            <button
              type="button"
              onClick={handleCopyCitations}
              className="inline-flex items-center gap-1.5 font-medium text-[#17594A] hover:text-[#114438] cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A] rounded-[2px] px-1 py-0.5"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Salin Sitasi</span>
                </>
              )}
            </button>
            <span aria-hidden="true" className="text-[#E6E2DC]">
              |
            </span>
            <a
              href="#referensi"
              className="font-medium text-[#1F1F1F] hover:text-[#17594A] underline underline-offset-4 decoration-[#E6E2DC] hover:decoration-[#17594A] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A] rounded-[2px]"
            >
              Daftar Pustaka
            </a>
          </div>
        </div>
      </div>

      {/* Tingkat 2: Masthead Tengah (3 Kolom dengan Garis Pembatas Vertikal Tipis) */}
      <div className="border-b border-[#E6E2DC]">
        <div className="mx-auto max-w-[1120px] px-4 sm:px-6 py-6 sm:py-8 grid grid-cols-1 md:grid-cols-12 items-center gap-4 md:gap-0">
          <div className="md:col-span-4 md:pr-6 md:border-r md:border-[#E6E2DC] text-center flex items-center justify-center">
            <a
              href="#teknologi"
              className="text-xs sm:text-[13px] italic text-[#595959] hover:text-[#17594A] transition-colors leading-relaxed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A] rounded-[2px] px-2 py-1"
            >
              Model Kemitraan BaaS: The Bancorp Bank &amp; Stride Bank
            </a>
          </div>

          <div className="md:col-span-4 px-4 text-center">
            <a
              href="#beranda"
              className="inline-block font-serif-editorial text-3xl sm:text-4xl tracking-tight text-[#1F1F1F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A] rounded-[2px] px-2"
            >
              <span className="font-bold tracking-wider">CHIME</span>{' '}
              <em className="italic font-normal text-[#17594A]">Financial</em>
            </a>
          </div>

          <div className="md:col-span-4 md:pl-6 md:border-l md:border-[#E6E2DC] text-center flex items-center justify-center">
            <a
              href="#ringasan"
              className="text-xs sm:text-[13px] italic text-[#595959] hover:text-[#17594A] transition-colors leading-relaxed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A] rounded-[2px] px-2 py-1"
            >
              Nasdaq: CHYM · Q3 2026: 10,9 Juta Active Members
            </a>
          </div>
        </div>
      </div>

      {/* Tingkat 3: Bar Navigasi Utama (Rata Tengah di Bawah Masthead) */}
      <div className="bg-white">
        <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
          {/* Desktop Navigation */}
          <nav
            aria-label="Navigasi utama"
            className="hidden lg:flex items-center justify-center gap-6 xl:gap-8 py-3.5 text-[13px] font-medium"
          >
            {NAV_LINKS.map((item) => {
              const targetId = item.href.replace('#', '');
              const isActive = activeSection === targetId;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className="whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A] rounded-[2px]"
                  style={{
                    color: isActive ? '#17594A' : '#1F1F1F',
                    borderColor: isActive ? '#17594A' : 'transparent',
                    fontWeight: isActive ? 600 : 500,
                  }}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Mobile Navigation Bar */}
          <div className="lg:hidden py-2.5 flex items-center justify-between">
            <span className="text-xs uppercase tracking-[0.12em] font-medium text-[#595959]">
              Navigasi Artikel
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-editorial-nav"
              className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-[#1F1F1F] bg-[#FAF9F7] border border-[#E6E2DC] rounded-[3px] cursor-pointer hover:border-[#17594A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A]"
            >
              {mobileOpen ? (
                <>
                  <X className="w-4 h-4" aria-hidden="true" />
                  <span>Tutup</span>
                </>
              ) : (
                <>
                  <Menu className="w-4 h-4" aria-hidden="true" />
                  <span>Menu</span>
                </>
              )}
            </button>
          </div>

          {mobileOpen && (
            <nav
              id="mobile-editorial-nav"
              aria-label="Menu navigasi seluler"
              className="lg:hidden pb-4 pt-1 border-t border-[#E6E2DC]"
            >
              <ul className="grid grid-cols-2 gap-1.5 pt-2">
                {NAV_LINKS.map((item) => {
                  const targetId = item.href.replace('#', '');
                  const isActive = activeSection === targetId;
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block px-3 py-2 text-sm rounded-[2px] border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A]"
                        style={{
                          backgroundColor: isActive ? '#FAF9F7' : '#FFFFFF',
                          borderColor: isActive ? '#17594A' : 'transparent',
                          color: isActive ? '#17594A' : '#1F1F1F',
                          fontWeight: isActive ? 600 : 500,
                        }}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
