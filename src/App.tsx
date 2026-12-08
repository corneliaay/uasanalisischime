import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import BackgroundSection from './components/BackgroundSection';
import TimelineSection from './components/TimelineSection';
import TechnologySection from './components/TechnologySection';
import RiskAndCrisisSection from './components/RiskAndCrisisSection';
import { CtaAndConclusionSection, ReferencesAndFooter } from './components/ConclusionAndRefs';
import ProfileCarousel from './components/ProfileCarousel';
import BentoAndStats from './components/BentoAndStats';

const OBSERVED_SECTIONS = [
  'beranda',
  'pengantar',
  'latar-belakang',
  'sejarah',
  'teknologi',
  'risiko-kegagalan',
  'opini-subyektif',
  'kesimpulan',
  'profil',
  'ringasan',
  'referensi',
];

export default function App() {
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [activeArchLayer, setActiveArchLayer] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState<string>('beranda');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [highlightedRefId, setHighlightedRefId] = useState<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 }
    );

    OBSERVED_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleJumpToRef = useCallback(
    (refId: number) => {
      setHighlightedRefId(refId);
      window.setTimeout(() => {
        const el = document.getElementById(`ref-${refId}`);
        if (el) {
          el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
        }
      }, 40);
      window.setTimeout(() => {
        setHighlightedRefId((prev) => (prev === refId ? null : prev));
      }, 2400);
    },
    [reducedMotion]
  );

  return (
    <div className="min-h-screen bg-white text-[#1F1F1F]">
      <Navbar activeSection={activeSection} scrollProgress={scrollProgress} />

      <main>
        <article>
          {/* Pembuka: Grid 3 Kartu Artikel Unggulan & Bagian 01 Pengantar */}
          <HeroSection />

          {/* Bagian 01: Latar Belakang & Definisi 5 Istilah Kunci */}
          <BackgroundSection onJumpToRef={handleJumpToRef} />

          {/* Bagian 02: Sejarah Singkat (15 Tonggak) & Grafik Pendapatan */}
          <TimelineSection reducedMotion={reducedMotion} />

          {/* Bagian 03: Teknologi, Cara Kerja & Sisi Kesuksesan */}
          <TechnologySection
            activeArchLayer={activeArchLayer}
            onActiveArchLayerChange={setActiveArchLayer}
            onJumpToRef={handleJumpToRef}
          />

          {/* Bagian 04 & 05: Sisi Kegagalan (7 Catatan) & Opini Subyektif (3 Opini) */}
          <RiskAndCrisisSection onJumpToRef={handleJumpToRef} />

          {/* CTA & Kesimpulan + Rekomendasi */}
          <CtaAndConclusionSection />

          {/* Bagian 06: 5 Kartu Profil (+ Modal Detail) & Sekilas Ringkasan (+ Toggle & Stats) */}
          <ProfileCarousel />
          <BentoAndStats reducedMotion={reducedMotion} />

          {/* Bagian 07: 41 Referensi APA & Footer */}
          <ReferencesAndFooter highlightedRefId={highlightedRefId} />
        </article>
      </main>
    </div>
  );
}
