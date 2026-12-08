import { useEffect, useRef, useState } from 'react';
import { TIMELINE_ITEMS } from '../data/caseStudyData';

interface TimelineSectionProps {
  reducedMotion: boolean;
}

export default function TimelineSection({ reducedMotion }: TimelineSectionProps) {
  const [barsVisible, setBarsVisible] = useState(reducedMotion);
  const chartRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion) {
      setBarsVisible(true);
      return;
    }

    const chartObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setBarsVisible(true);
          chartObserver.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    if (chartRef.current) chartObserver.observe(chartRef.current);

    return () => {
      chartObserver.disconnect();
    };
  }, [reducedMotion]);

  return (
    <section id="sejarah" className="py-14 sm:py-20 px-4 sm:px-6 border-b border-[#E6E2DC] bg-[#FAF9F7]">
      <div className="mx-auto max-w-[840px]">
        <p className="text-xs uppercase tracking-[0.14em] text-[#595959] font-medium mb-2">
          Bagian 02 · Sejarah Singkat
        </p>
        <h2 className="font-serif-editorial text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.18] text-[#1F1F1F] text-balance">
          Dari Startup Kecil ke{' '}
          <em className="italic font-normal text-[#17594A]">Nasdaq</em>
        </h2>

        {/* 15 Titik Linimasa (2012–2027) */}
        <div className="mt-10 bg-white border border-[#E6E2DC] rounded-[3px] p-6 sm:p-10">
          <ol className="relative space-y-6 before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[1px] before:bg-[#E6E2DC]">
            {TIMELINE_ITEMS.map((item) => (
              <li key={item.year} className="relative pl-8">
                <span
                  aria-hidden="true"
                  className="absolute left-[2px] top-1.5 w-[11px] h-[11px] rounded-[2px] bg-[#17594A]"
                />
                <div className="pb-5 border-b border-[#E6E2DC] last:border-b-0 last:pb-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#17594A] tabular-nums">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-[16px] leading-[1.72] text-[#1F1F1F] max-w-[70ch]">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Catatan Analisis Akuisisi Stride Bank */}
        <div className="mt-8 bg-white border border-[#E6E2DC] rounded-[3px] p-6 sm:p-8">
          <p className="text-xs uppercase tracking-[0.14em] text-[#17594A] font-semibold mb-2">
            Catatan Analisis
          </p>
          <p className="text-[16px] sm:text-[17px] leading-[1.75] font-medium text-[#1F1F1F]">
            Rencana akuisisi Stride Bank penting untuk analisis: model yang selama ini murni bermitra dengan bank berlisensi berpotensi bergeser ke arah kepemilikan bank sendiri.
          </p>
        </div>

        {/* Grafik Pendapatan Chime */}
        <div ref={chartRef} className="mt-8 bg-white border border-[#E6E2DC] rounded-[3px] p-6 sm:p-10">
          <div className="pb-6 border-b border-[#E6E2DC]">
            <h3 className="font-serif-editorial text-2xl font-semibold tracking-tight text-[#1F1F1F]">
              Pendapatan Chime (US$ miliar)
            </h3>
            <p className="mt-1 text-sm text-[#595959]">
              Sumber: Chime Financial, Inc. (2026); Entrepreneur (2025).
            </p>
          </div>

          <div
            role="img"
            aria-label="Grafik batang Pendapatan Chime dalam miliar dolar AS: tahun 2023 sebesar 1,3 miliar dolar AS dan tahun 2024 sebesar 1,7 miliar dolar AS"
            className="mt-7 space-y-5"
          >
            {[
              { year: '2023', value: 1.3, display: 'US$1,3 miliar', pct: (1.3 / 2.0) * 100 },
              { year: '2024', value: 1.7, display: 'US$1,7 miliar', pct: (1.7 / 2.0) * 100 },
            ].map((bar) => (
              <div key={bar.year} className="grid grid-cols-12 items-center gap-4">
                <span className="col-span-2 text-sm font-semibold text-[#1F1F1F] tabular-nums">
                  {bar.year}
                </span>
                <div className="col-span-7 sm:col-span-8 h-8 bg-[#FAF9F7] border border-[#E6E2DC] rounded-[2px] overflow-hidden p-1">
                  <div
                    className="h-full rounded-[1px] transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] origin-left"
                    style={{
                      width: `${bar.pct}%`,
                      transform: barsVisible ? 'scaleX(1)' : 'scaleX(0.05)',
                      backgroundColor: bar.year === '2024' ? '#17594A' : '#595959',
                    }}
                  />
                </div>
                <span className="col-span-3 sm:col-span-2 text-xs sm:text-sm font-semibold text-right text-[#17594A] tabular-nums">
                  {bar.display}
                </span>
              </div>
            ))}
          </div>

          {/* Tabel Ringkasan Kinerja Keuangan (2023–Q3 2026) */}
          <div className="mt-8 pt-6 border-t border-[#E6E2DC]">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#E6E2DC] text-xs uppercase tracking-[0.1em] text-[#595959]">
                    <th className="py-2.5 pr-4 font-semibold">Periode</th>
                    <th className="py-2.5 pr-4 font-semibold">Pendapatan</th>
                    <th className="py-2.5 font-semibold">Laba / Rugi Bersih &amp; Metrik</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6E2DC] text-[#1F1F1F] tabular-nums">
                  <tr>
                    <td className="py-3 pr-4 font-medium">2023</td>
                    <td className="py-3 pr-4 font-semibold">US$1,28 miliar</td>
                    <td className="py-3 text-[#595959]">Rugi bersih US$203 juta</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium">2024</td>
                    <td className="py-3 pr-4 font-semibold">US$1,67 miliar</td>
                    <td className="py-3 text-[#595959]">Rugi bersih menyusut menjadi US$25 juta</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium">Q1 2026</td>
                    <td className="py-3 pr-4 font-semibold">US$647 juta</td>
                    <td className="py-3 text-[#595959]">Laba bersih US$53 juta</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium">Q3 2026</td>
                    <td className="py-3 pr-4 font-semibold text-[#17594A]">US$718 juta</td>
                    <td className="py-3 text-[#595959]">10,9 juta anggota aktif per 30 September 2026</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#595959]">
              Dalam prospektus SEC Form S-1 dan laporan terbaru, pendapatan tercatat tumbuh dari{' '}
              <span className="font-semibold text-[#1F1F1F] tabular-nums">US$1,28 miliar</span> (2023, rugi bersih US$203 juta) menjadi{' '}
              <span className="font-semibold text-[#1F1F1F] tabular-nums">US$1,67 miliar</span> (2024, rugi bersih menyusut menjadi US$25 juta), lalu mencetak{' '}
              <span className="font-semibold text-[#1F1F1F] tabular-nums">US$647 juta</span> pada Q1 2026 (laba bersih US$53 juta) serta{' '}
              <span className="font-semibold text-[#1F1F1F] tabular-nums">10,9 juta</span> anggota aktif per 30 September 2026.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
