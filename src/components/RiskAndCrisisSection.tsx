import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { FAILURE_CASES, SUBJECTIVE_OPINIONS } from '../data/caseStudyData';

interface RiskAndCrisisSectionProps {
  onJumpToRef: (refId: number) => void;
}

export default function RiskAndCrisisSection({ onJumpToRef }: RiskAndCrisisSectionProps) {
  const [expandedIds, setExpandedIds] = useState<string[]>(() =>
    FAILURE_CASES.map((c) => c.id)
  );

  const toggleItem = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allExpanded = expandedIds.length === FAILURE_CASES.length;

  return (
    <>
      {/* Bagian 04: Sisi Kegagalan, Sanksi Regulator & Krisis Operasional (2022–2026) */}
      <section id="risiko-kegagalan" className="py-14 sm:py-20 px-4 sm:px-6 border-b border-[#E6E2DC] bg-[#FAF9F7]">
        <div className="mx-auto max-w-[960px]">
          <p className="text-xs uppercase tracking-[0.14em] text-[#595959] font-medium mb-2">
            Bagian 04 · Pembahasan Sisi Kegagalan, Sanksi Regulator &amp; Krisis (2022–2026)
          </p>
          <h2 className="font-serif-editorial text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.18] text-[#1F1F1F] text-balance">
            Sanksi Regulator, Koreksi Valuasi, &amp;{' '}
            <em className="italic font-normal text-[#17594A]">Krisis Operasional</em>
          </h2>
          <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.75] text-[#595959] max-w-[70ch]">
            Di balik ekspansi digital dan pencatatan saham di Nasdaq, rentang tahun 2022 hingga 2026 juga menyingkap celah kepatuhan perlindungan konsumen, tekanan valuasi pascapandemi, gugatan privasi data, serta restrukturisasi tenaga kerja berbasis AI.
          </p>

          {/* 3 Metrik Ringkasan */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 bg-white border border-[#E6E2DC] rounded-[3px] divide-y md:divide-y-0 md:divide-x divide-[#E6E2DC]">
            <div className="p-6 sm:p-7">
              <p className="text-xs uppercase tracking-[0.12em] text-[#17594A] font-semibold">
                Sanksi Regulator 2024
              </p>
              <p className="mt-3 font-serif-editorial text-3xl font-semibold text-[#1F1F1F] tabular-nums">
                US$7,05+ juta
              </p>
              <p className="mt-2 text-sm leading-[1.65] text-[#595959]">
                Akumulasi denda DFPI California (US$2,5 juta), denda perdata CFPB (US$3,25 juta), dan ganti rugi konsumen minimal US$1,3 juta.
              </p>
            </div>

            <div className="p-6 sm:p-7">
              <p className="text-xs uppercase tracking-[0.12em] text-[#17594A] font-semibold">
                Koreksi Valuasi IPO 2025
              </p>
              <p className="mt-3 font-serif-editorial text-3xl font-semibold text-[#1F1F1F] tabular-nums">
                &gt;50% Turun
              </p>
              <p className="mt-2 text-sm leading-[1.65] text-[#595959]">
                Dari valuasi puncak Seri G 2021 sebesar US$24,93 miliar (~US$25 miliar) menjadi sekitar US$11,2 miliar saat penawaran IPO Juni 2025.
              </p>
            </div>

            <div className="p-6 sm:p-7">
              <p className="text-xs uppercase tracking-[0.12em] text-[#17594A] font-semibold">
                Efisiensi &amp; PHK (2022–2026)
              </p>
              <p className="mt-3 font-serif-editorial text-3xl font-semibold text-[#1F1F1F] tabular-nums">
                ~310 Karyawan
              </p>
              <p className="mt-2 text-sm leading-[1.65] text-[#595959]">
                Dua gelombang PHK: 12% staf (~160 orang) pada November 2022 dan ~10% staf (~150 orang dari 1.519 pegawai) pada Juli 2026 berbasis efisiensi AI.
              </p>
            </div>
          </div>

          {/* Daftar Artikel / Akordeon Detail Kegagalan (7 Catatan) */}
          <div className="mt-10 bg-white border border-[#E6E2DC] rounded-[3px]">
            <div className="px-6 py-4 border-b border-[#E6E2DC] flex flex-wrap items-center justify-between gap-3 bg-[#FAF9F7]">
              <h3 className="text-xs uppercase tracking-[0.12em] font-semibold text-[#1F1F1F]">
                7 Catatan Kegagalan, Sanksi, &amp; Krisis Operasional
              </h3>
              <button
                type="button"
                onClick={() =>
                  setExpandedIds(allExpanded ? [] : FAILURE_CASES.map((c) => c.id))
                }
                className="text-xs font-semibold text-[#17594A] hover:text-[#114438] underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A] rounded-[2px]"
              >
                {allExpanded ? 'Ringkas semua' : 'Buka semua'}
              </button>
            </div>

            <div className="divide-y divide-[#E6E2DC]">
              {FAILURE_CASES.map((item, idx) => {
                const isOpen = expandedIds.includes(item.id);
                return (
                  <article key={item.id} className="p-6 sm:p-7">
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      className="w-full text-left flex items-start justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A] rounded-[2px]"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#595959]">
                          <span className="uppercase tracking-[0.12em] font-semibold text-[#17594A] tabular-nums">
                            0{idx + 1} · {item.tag}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{item.period}</span>
                        </div>
                        <h4 className="mt-2 font-serif-editorial text-xl font-semibold text-[#1F1F1F] leading-snug">
                          {item.title}
                        </h4>
                      </div>
                      <span className="mt-1 p-1 border border-[#E6E2DC] rounded-[2px] text-[#595959] shrink-0">
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-4 h-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="mt-4">
                        <p className="text-[16px] leading-[1.75] text-[#1F1F1F] max-w-[72ch]">
                          {item.description}
                        </p>

                        <div className="mt-4 pt-4 border-t border-[#E6E2DC] flex flex-wrap items-center justify-between gap-3">
                          <span className="text-xs font-semibold text-[#1F1F1F] bg-[#FAF9F7] border border-[#E6E2DC] px-2.5 py-1 rounded-[2px] tabular-nums">
                            {item.metricBadge}
                          </span>

                          <div className="flex flex-wrap items-center gap-2">
                            {item.refIds.map((ref) => (
                              <a
                                key={ref.refId}
                                href={`#ref-${ref.refId}`}
                                onClick={(e) => {
                                  e.preventDefault();
                                  onJumpToRef(ref.refId);
                                }}
                                aria-label={`Lihat referensi ${ref.refId}: ${ref.label}`}
                                className="text-xs font-semibold text-[#17594A] bg-[#FAF9F7] border border-[#E6E2DC] px-2 py-0.5 rounded-[2px] hover:border-[#17594A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A]"
                              >
                                [{ref.refId}] {ref.label}
                              </a>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Bagian 05: Opini Subyektif Kritis */}
      <section id="opini-subyektif" className="py-14 sm:py-20 px-4 sm:px-6 border-b border-[#E6E2DC] bg-white">
        <div className="mx-auto max-w-[840px]">
          <p className="text-xs uppercase tracking-[0.14em] text-[#595959] font-medium mb-2">
            Bagian 05 · Opini Subyektif Kritis
          </p>
          <h2 className="font-serif-editorial text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.18] text-[#1F1F1F] text-balance">
            Analisis Kritis terhadap{' '}
            <em className="italic font-normal text-[#17594A]">Dualisme Kinerja</em>{' '}
            Chime Financial
          </h2>
          <p className="mt-3 text-[16px] leading-[1.75] text-[#595959] max-w-[70ch]">
            Menilai secara berimbang pertemuan antara keunggulan rekayasa digital Chime dan kelemahan struktural yang terungkap selama periode 2022–2026.
          </p>

          <div className="mt-10 divide-y divide-[#E6E2DC] border-t border-b border-[#E6E2DC]">
            {SUBJECTIVE_OPINIONS.map((op) => (
              <article key={op.id} className="py-8">
                <p className="text-xs uppercase tracking-[0.14em] text-[#17594A] font-semibold tabular-nums">
                  Opini {op.number}
                </p>
                <h3 className="mt-2 font-serif-editorial text-xl sm:text-2xl italic font-medium leading-snug text-[#1F1F1F]">
                  “{op.title}”
                </h3>
                <p className="mt-4 text-[16px] leading-[1.78] text-[#595959] max-w-[72ch]">
                  {op.analysis}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
