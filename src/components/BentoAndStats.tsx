import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { STATS_ITEMS } from '../data/caseStudyData';

interface BentoAndStatsProps {
  reducedMotion: boolean;
}

export default function BentoAndStats({ reducedMotion }: BentoAndStatsProps) {
  const [partnerBankView, setPartnerBankView] = useState(true);
  const [statsVisible, setStatsVisible] = useState(false);
  const [counts, setCounts] = useState<number[]>(
    STATS_ITEMS.map((s) => (reducedMotion ? s.numericTarget : 0))
  );

  const statsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion) {
      setStatsVisible(true);
      setCounts(STATS_ITEMS.map((s) => s.numericTarget));
      return;
    }

    const statsObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStatsVisible(true);
          statsObserver.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    if (statsRef.current) statsObserver.observe(statsRef.current);

    return () => {
      statsObserver.disconnect();
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!statsVisible || reducedMotion) return;
    const duration = 1100;
    const start = performance.now();
    let raf = 0;

    const animate = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setCounts(STATS_ITEMS.map((s) => s.numericTarget * eased));
      if (p < 1) {
        raf = requestAnimationFrame(animate);
      } else {
        setCounts(STATS_ITEMS.map((s) => s.numericTarget));
      }
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [statsVisible, reducedMotion]);

  const formatStatValue = (idx: number, val: number) => {
    const item = STATS_ITEMS[idx];
    if (item.decimals > 0) {
      return `${item.prefix}${val.toFixed(item.decimals).replace('.', ',')}${item.suffix}`;
    }
    return `${item.prefix}${Math.round(val)}${item.suffix}`;
  };

  return (
    <section id="ringasan" className="py-14 sm:py-20 px-4 sm:px-6 border-b border-[#E6E2DC] bg-white">
      <div className="mx-auto max-w-[960px]">
        <p className="text-xs uppercase tracking-[0.14em] text-[#595959] font-medium mb-2">
          Ringkasan
        </p>
        <h2 className="font-serif-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#1F1F1F]">
          Sekilas{' '}
          <em className="italic font-normal text-[#17594A]">Chime</em>
        </h2>

        {/* 3-Column Editorial Bento Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Model Kemitraan + Toggle Bank mitra */}
          <div className="md:col-span-6 editorial-paper p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E6E2DC]">
                <span className="text-xs uppercase tracking-[0.12em] font-semibold text-[#17594A]">
                  Model Kemitraan
                </span>

                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-semibold text-[#1F1F1F]">Bank mitra</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={partnerBankView}
                    aria-label="Bank mitra"
                    onClick={() => setPartnerBankView((v) => !v)}
                    className="relative w-11 h-6 rounded-[3px] border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A]"
                    style={{
                      backgroundColor: partnerBankView ? '#17594A' : '#E6E2DC',
                      borderColor: partnerBankView ? '#17594A' : '#D2CCC3',
                    }}
                  >
                    <span
                      className={`block w-4 h-4 rounded-[2px] bg-white transition-transform ${
                        partnerBankView ? 'translate-x-5' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>

              <p className="mt-5 font-serif-editorial text-xl font-semibold leading-snug text-[#1F1F1F]">
                Chime bukan bank. Layanan perbankan disediakan oleh bank mitra berlisensi.
              </p>

              <p className="mt-3 text-[15px] leading-[1.7] text-[#595959]">
                {partnerBankView
                  ? 'Rekening dan simpanan nasabah dikelola oleh The Bancorp Bank, N.A. dan Stride Bank, N.A. sebagai bank anggota FDIC.'
                  : 'Chime memegang antarmuka aplikasi seluler dan pengalaman pengguna, terhubung ke infrastruktur bank mitra lewat API.'}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E6E2DC]">
              <a
                href="#teknologi"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#17594A] hover:text-[#114438] underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A] rounded-[2px]"
              >
                <span>Lihat cara kerja</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Operasional */}
          <div className="md:col-span-3 editorial-box p-7 flex flex-col justify-between">
            <span className="text-xs uppercase tracking-[0.12em] font-semibold text-[#595959]">
              Operasional
            </span>
            <div className="mt-6">
              <p className="font-serif-editorial text-2xl font-semibold leading-snug text-[#1F1F1F]">
                Digital-first,{' '}
                <em className="italic font-normal text-[#17594A]">tanpa cabang</em>.
              </p>
              <p className="mt-3 text-[15px] leading-[1.68] text-[#595959]">
                Seluruh layanan dirancang untuk seluler tanpa perlu datang ke kantor cabang fisik.
              </p>
            </div>
          </div>

          {/* Ekosistem Produk Utama */}
          <div className="md:col-span-3 editorial-box p-7 flex flex-col justify-between">
            <div>
              <span className="text-xs uppercase tracking-[0.12em] font-semibold text-[#595959]">
                Ekosistem
              </span>
              <h3 className="mt-3 font-serif-editorial text-2xl font-semibold text-[#1F1F1F]">
                Produk utama
              </h3>
            </div>

            <ul className="mt-6 space-y-3 border-t border-[#E6E2DC] pt-4">
              {[
                { name: 'Pembayaran', level: 'Inti' },
                { name: 'Kredit', level: 'Sekunder' },
                { name: 'Investasi', level: 'Ekspansi' },
              ].map((item) => (
                <li
                  key={item.name}
                  className="flex items-center justify-between gap-2 text-[15px]"
                >
                  <span className="font-medium text-[#1F1F1F]">{item.name}</span>
                  <span className="text-xs font-medium text-[#17594A]">
                    {item.level}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 4 Angka Utama + Catatan Metodologi */}
        <div ref={statsRef} className="mt-8 editorial-paper p-6 sm:p-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {STATS_ITEMS.map((item, idx) => (
              <div key={item.id} className="space-y-1">
                <p className="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#17594A] tabular-nums">
                  {formatStatValue(idx, counts[idx])}
                </p>
                <p className="text-sm font-medium text-[#595959]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-6 pt-5 border-t border-[#E6E2DC] text-sm leading-relaxed text-[#595959]">
            <strong className="font-semibold text-[#1F1F1F]">Catatan Metodologi:</strong>{' '}
            Angka &lsquo;sekitar 22 juta nasabah&rsquo; (2024) dan &lsquo;10,9 juta Active Members&rsquo; (2026) memakai definisi berbeda, jadi tidak dibandingkan langsung.
          </p>
        </div>
      </div>
    </section>
  );
}
