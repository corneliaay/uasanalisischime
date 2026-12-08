import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { RECOMMENDATIONS, ReferenceEntry, REFERENCES } from '../data/caseStudyData';

export function CtaAndConclusionSection() {
  const [copied, setCopied] = useState(false);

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
    <>
      {/* CTA Block */}
      <section id="cta" className="py-12 sm:py-16 px-4 sm:px-6 border-b border-[#E6E2DC] bg-[#FAF9F7]">
        <div className="mx-auto max-w-[840px]">
          <div className="bg-white border border-[#E6E2DC] rounded-[3px] p-7 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-[#17594A] font-semibold mb-1.5">
                Verifikasi Sumber
              </p>
              <h2 className="font-serif-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-[#1F1F1F]">
                Siap{' '}
                <em className="italic font-normal text-[#17594A]">menelusuri sumbernya</em>
                ?
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="#referensi"
                className="inline-flex items-center justify-center bg-[#17594A] text-white px-5 py-2.5 text-sm font-medium rounded-[3px] hover:bg-[#114438] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A]"
              >
                Baca daftar pustaka
              </a>

              <button
                type="button"
                onClick={handleCopyCitations}
                className="inline-flex items-center gap-2 border border-[#E6E2DC] bg-[#FAF9F7] px-5 py-2.5 text-sm font-medium text-[#1F1F1F] rounded-[3px] hover:border-[#17594A] hover:text-[#17594A] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A]"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#17594A]" aria-hidden="true" />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>Salin sitasi</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Kesimpulan & Rekomendasi */}
      <section id="kesimpulan" className="py-14 sm:py-20 px-4 sm:px-6 border-b border-[#E6E2DC] bg-white">
        <div className="mx-auto max-w-[960px]">
          <div className="max-w-[840px]">
            <p className="text-xs uppercase tracking-[0.14em] text-[#595959] font-medium mb-2">
              Kesimpulan
            </p>
            <h2 className="font-serif-editorial text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.18] text-[#1F1F1F]">
              Evolusi Model{' '}
              <em className="italic font-normal text-[#17594A]">Neobank</em>
            </h2>

            <p className="mt-5 text-[17px] leading-[1.78] text-[#1F1F1F] max-w-[70ch]">
              Chime menunjukkan bahwa layanan perbankan digital dapat tumbuh pesat lewat kemitraan dengan bank berlisensi. Model ini efisien, tetapi bergantung pada mitra dan regulasi. Rencana akuisisi Stride Bank menunjukkan bahwa model tersebut terus berevolusi.
            </p>

            <blockquote className="my-8 py-6 border-t border-b border-[#E6E2DC] font-serif-editorial italic text-xl sm:text-2xl text-[#17594A] leading-snug">
              Apakah masa depan neobank terletak pada kemitraan atau kepemilikan bank sendiri?
            </blockquote>

            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-[#595959] font-semibold mb-2">
                Sintesis Kesimpulan · 2022–2026
              </p>
              <p className="text-[16px] leading-[1.78] text-[#595959] max-w-[72ch]">
                Secara seimbang, Chime membuktikan daya saing model <em>neobank</em> berbiaya rendah berbasis infrastruktur <em>cloud serverless</em> AWS dan agen AI Jade hingga sukses melantai di Nasdaq, namun sekaligus menjadi pelajaran penting mengenai risiko keterlambatan pengembalian dana nasabah (sanksi DFPI dan CFPB), koreksi valuasi lebih dari 50% menjelang IPO, serta batas ketergantungan pada bank mitra yang mendorong akuisisi Stride Bank senilai US$590 juta.
              </p>
            </div>
          </div>

          {/* 2 Kartu Rekomendasi */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {RECOMMENDATIONS.map((rec) => (
              <article key={rec.id} className="editorial-paper p-6 sm:p-8">
                <p className="text-xs uppercase tracking-[0.12em] font-semibold text-[#17594A]">
                  {rec.audience}
                </p>
                <h3 className="mt-2 font-serif-editorial text-xl font-semibold text-[#1F1F1F]">
                  {rec.title}
                </h3>
                <ul className="mt-4 space-y-3 border-t border-[#E6E2DC] pt-4">
                  {rec.points.map((pt, idx) => (
                    <li
                      key={idx}
                      className="text-[15px] leading-[1.7] text-[#595959] flex items-start gap-2.5"
                    >
                      <span className="text-[#17594A] font-semibold shrink-0 tabular-nums">
                        {idx + 1}.
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

interface ReferencesAndFooterProps {
  highlightedRefId: number | null;
}

type CategoryFilter = 'Semua' | ReferenceEntry['category'];

export function ReferencesAndFooter({ highlightedRefId }: ReferencesAndFooterProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('Semua');

  const categories: ReferenceEntry['category'][] = [
    'Sumber akademik',
    'Sumber data perusahaan',
    'Sumber pendukung',
    'Sumber sisi kesuksesan & teknologi (2022–2026)',
    'Sumber sisi kegagalan, sanksi & krisis (2022–2026)',
  ];

  // Ensure highlighted citation is visible even if user had filtered another category
  useEffect(() => {
    if (highlightedRefId !== null) {
      setSelectedCategory('Semua');
    }
  }, [highlightedRefId]);

  const visibleCategories =
    selectedCategory === 'Semua'
      ? categories
      : categories.filter((c) => c === selectedCategory);

  return (
    <>
      <section id="referensi" className="py-14 sm:py-20 px-4 sm:px-6 bg-white">
        <div className="mx-auto max-w-[960px]">
          <p className="text-xs uppercase tracking-[0.14em] text-[#595959] font-medium mb-2">
            Bagian 07 · Referensi (41 Sumber APA)
          </p>
          <h2 className="font-serif-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#1F1F1F]">
            Daftar{' '}
            <em className="italic font-normal text-[#17594A]">Pustaka</em>{' '}
            (APA)
          </h2>

          {/* Filter Kategori */}
          <div
            role="tablist"
            aria-label="Filter kategori referensi"
            className="mt-6 flex flex-wrap gap-2 pb-6 border-b border-[#E6E2DC]"
          >
            {(['Semua', ...categories] as CategoryFilter[]).map((cat) => {
              const isActive = selectedCategory === cat;
              const label = cat === 'Semua' ? 'Tampilkan Semua (41)' : cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(cat)}
                  className="px-3 py-1.5 text-xs font-medium rounded-[2px] border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A]"
                  style={{
                    backgroundColor: isActive ? '#17594A' : '#FAF9F7',
                    borderColor: isActive ? '#17594A' : '#E6E2DC',
                    color: isActive ? '#FFFFFF' : '#1F1F1F',
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="mt-8 space-y-8">
            {visibleCategories.map((cat) => {
              const items = REFERENCES.filter((r) => r.category === cat);
              return (
                <div key={cat} className="editorial-paper p-6 sm:p-8">
                  <h3 className="font-serif-editorial text-xl font-semibold text-[#1F1F1F] pb-4 border-b border-[#E6E2DC]">
                    {cat}
                  </h3>
                  <ol className="mt-4 space-y-3 divide-y divide-[#E6E2DC]">
                    {items.map((ref) => {
                      const isHighlighted = highlightedRefId === ref.id;
                      return (
                        <li
                          key={ref.id}
                          id={`ref-${ref.id}`}
                          className={`pt-3 first:pt-0 rounded-[2px] transition-colors ${
                            isHighlighted ? 'ref-flash' : ''
                          }`}
                        >
                          <div className="flex items-start gap-3 text-[15px] leading-[1.7]">
                            <span className="text-xs font-semibold text-[#17594A] mt-1 shrink-0 tabular-nums w-8">
                              [{ref.id}]
                            </span>
                            <div className="text-[#595959]">
                              <span>{ref.authorsYear} </span>
                              <span className="font-medium text-[#1F1F1F]">
                                {ref.title}{' '}
                              </span>
                              <span className="italic">{ref.source} </span>
                              <a
                                href={ref.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 editorial-link break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A] rounded-[2px]"
                              >
                                <span>{ref.url}</span>
                                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              </a>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="border-t border-[#E6E2DC] py-8 px-4 sm:px-6 bg-[#FAF9F7]">
        <div className="mx-auto max-w-[1120px] flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <p className="text-[#595959] text-center sm:text-left">
            Model Bank Digital Berbasis Kemitraan Fintech: Analisis Layanan Chime Financial di Amerika Serikat
          </p>
          <p className="font-semibold shrink-0 text-[#1F1F1F]">
            Diperbarui: Desember 2026
          </p>
        </div>
      </footer>
    </>
  );
}
