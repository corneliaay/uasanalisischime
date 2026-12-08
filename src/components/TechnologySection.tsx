import { useState } from 'react';
import { ArrowRight, Layers } from 'lucide-react';
import {
  ARCHITECTURE_LAYERS,
  CONCEPT_CARDS,
  FLOW_STEPS,
  SUCCESS_HIGHLIGHTS,
  SUPPORTING_TECHNOLOGIES,
} from '../data/caseStudyData';

interface TechnologySectionProps {
  activeArchLayer: number | null;
  onActiveArchLayerChange: (index: number | null) => void;
  onJumpToRef: (refId: number) => void;
}

export default function TechnologySection({
  activeArchLayer,
  onActiveArchLayerChange,
  onJumpToRef,
}: TechnologySectionProps) {
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  return (
    <section id="teknologi" className="py-14 sm:py-20 px-4 sm:px-6 border-b border-[#E6E2DC] bg-white">
      <div className="mx-auto max-w-[960px]">
        <p className="text-xs uppercase tracking-[0.14em] text-[#595959] font-medium mb-2">
          Bagian 03 · Konsep, Cara Kerja Teknologi &amp; Sisi Kesuksesan
        </p>
        <h2 className="font-serif-editorial text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.18] text-[#1F1F1F] text-balance">
          Bagaimana{' '}
          <em className="italic font-normal text-[#17594A]">Chime</em>{' '}
          Bekerja
        </h2>

        {/* 4 Prinsip Utama */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {CONCEPT_CARDS.map((card, idx) => (
            <article
              key={card.id}
              className="editorial-paper p-6 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#17594A] tabular-nums">
                  Prinsip 0{idx + 1}
                </p>
                <h3 className="mt-2 font-serif-editorial text-xl font-semibold text-[#1F1F1F]">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.7] text-[#595959]">
                  {card.description}
                  {card.citation && card.refId && (
                    <sup className="ml-1">
                      <a
                        href={`#ref-${card.refId}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onJumpToRef(card.refId!);
                        }}
                        className="inline-block px-1 py-0.5 text-[11px] font-semibold text-[#17594A] bg-white border border-[#E6E2DC] rounded-[2px] hover:border-[#17594A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A]"
                      >
                        {card.citation} [{card.refId}]
                      </a>
                    </sup>
                  )}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Alur Layanan 5 Tahap (Interaktif) */}
        <div className="mt-10 editorial-box p-6 sm:p-8">
          <div className="pb-5 border-b border-[#E6E2DC]">
            <h3 className="font-serif-editorial text-2xl font-semibold tracking-tight text-[#1F1F1F]">
              Alur Layanan &amp; Pemrosesan Transaksi
            </h3>
            <p className="mt-1 text-sm text-[#595959]">
              Klik setiap tahap untuk melihat proses kerja aplikasi hingga bank mitra.
            </p>
          </div>

          <div
            role="region"
            aria-label="Diagram alur layanan Chime"
            className="mt-6 grid grid-cols-1 md:grid-cols-5 gap-3 items-stretch"
          >
            {FLOW_STEPS.map((step, idx) => {
              const isSelected = idx === activeStepIdx;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveStepIdx(idx)}
                  aria-pressed={isSelected}
                  className="text-left p-4 rounded-[3px] border transition-colors flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A]"
                  style={{
                    backgroundColor: isSelected ? '#17594A' : '#FAF9F7',
                    borderColor: isSelected ? '#17594A' : '#E6E2DC',
                    color: isSelected ? '#FFFFFF' : '#1F1F1F',
                  }}
                >
                  <div>
                    <span
                      className="text-xs font-semibold uppercase tracking-[0.08em] tabular-nums"
                      style={{ color: isSelected ? '#E6E2DC' : '#17594A' }}
                    >
                      Tahap {step.stepNumber}
                    </span>
                    <p
                      className="mt-2 text-sm font-semibold leading-snug"
                      style={{ color: isSelected ? '#FFFFFF' : '#1F1F1F' }}
                    >
                      {step.title}
                    </p>
                  </div>
                  {idx < FLOW_STEPS.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="hidden md:block w-4 h-4 mt-4 self-end"
                      style={{ color: isSelected ? '#FFFFFF' : '#595959' }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-5 p-5 bg-[#FAF9F7] border border-[#E6E2DC] rounded-[3px]">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#17594A] tabular-nums">
              Tahap {FLOW_STEPS[activeStepIdx].stepNumber}: {FLOW_STEPS[activeStepIdx].title}
            </p>
            <p className="mt-2 text-[16px] leading-[1.72] text-[#1F1F1F] max-w-[70ch]">
              {FLOW_STEPS[activeStepIdx].detail}
            </p>
          </div>
        </div>

        {/* Arsitektur Berlapis 5 Layer & Teknologi Pendukung */}
        <div className="mt-10 editorial-box p-6 sm:p-8">
          <div className="flex items-center gap-2.5 pb-4 border-b border-[#E6E2DC]">
            <Layers className="w-5 h-5 text-[#17594A]" aria-hidden="true" />
            <div>
              <h3 className="font-serif-editorial text-2xl font-semibold tracking-tight text-[#1F1F1F]">
                Arsitektur Berlapis Layanan
              </h3>
              <p className="text-sm text-[#595959]">
                Pilih salah satu lapisan untuk menyorot peran dan pengelolanya.
              </p>
            </div>
          </div>

          <ol className="mt-6 space-y-2.5">
            {ARCHITECTURE_LAYERS.map((layer, idx) => {
              const isActive = activeArchLayer === idx;
              return (
                <li key={layer.id}>
                  <button
                    type="button"
                    onMouseEnter={() => onActiveArchLayerChange(idx)}
                    onMouseLeave={() => onActiveArchLayerChange(null)}
                    onFocus={() => onActiveArchLayerChange(idx)}
                    onBlur={() => onActiveArchLayerChange(null)}
                    onClick={() => onActiveArchLayerChange(isActive ? null : idx)}
                    className="w-full text-left p-4 rounded-[3px] border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A]"
                    style={{
                      backgroundColor: isActive ? '#FAF9F7' : '#FFFFFF',
                      borderColor: isActive ? '#17594A' : '#E6E2DC',
                    }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[15px] font-semibold text-[#1F1F1F]">
                        <span className="text-xs font-semibold text-[#17594A] mr-2 tabular-nums">
                          0{layer.level}.
                        </span>
                        {layer.name}
                      </span>
                      <span className="text-xs font-medium text-[#17594A]">
                        {layer.owner}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[14px] leading-[1.65] text-[#595959]">
                      {layer.role}
                    </p>
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="mt-7 pt-5 border-t border-[#E6E2DC]">
            <h4 className="text-xs uppercase tracking-[0.12em] font-semibold text-[#595959] mb-3">
              Teknologi Pendukung
            </h4>
            <div className="flex flex-wrap gap-2">
              {SUPPORTING_TECHNOLOGIES.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 text-xs font-medium text-[#1F1F1F] bg-[#FAF9F7] border border-[#E6E2DC] rounded-[2px]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Sisi Kesuksesan & Inovasi Teknologi (2022–2026) */}
        <div className="mt-10 editorial-paper p-6 sm:p-9">
          <div className="pb-6 border-b border-[#E6E2DC]">
            <p className="text-xs uppercase tracking-[0.14em] text-[#17594A] font-semibold mb-2">
              Sisi Kesuksesan · 2022–2026
            </p>
            <h3 className="font-serif-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-[#1F1F1F]">
              Implementasi Teknologi, AI, &amp; Capaian Strategis Chime
            </h3>
            <p className="mt-2 text-[15px] leading-[1.68] text-[#595959] max-w-[70ch]">
              Lima pilar keberhasilan operasional, kecerdasan buatan, dan pasar modal yang menopang pertumbuhan Chime dalam empat tahun terakhir.
            </p>
          </div>

          <div className="divide-y divide-[#E6E2DC]">
            {SUCCESS_HIGHLIGHTS.map((item, idx) => (
              <article key={item.id} className="py-6 first:pt-6 last:pb-0">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#595959]">
                  <span className="uppercase tracking-[0.12em] font-semibold text-[#17594A]">
                    0{idx + 1} · {item.tag}
                  </span>
                  <span className="tabular-nums font-medium">{item.period}</span>
                </div>

                <h4 className="mt-2 font-serif-editorial text-xl font-semibold text-[#1F1F1F]">
                  {item.title}
                </h4>

                <p className="mt-2.5 text-[15px] sm:text-[16px] leading-[1.72] text-[#1F1F1F] max-w-[72ch]">
                  {item.description}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-[#1F1F1F] bg-white border border-[#E6E2DC] px-2.5 py-1 rounded-[2px] tabular-nums">
                    {item.metricBadge}
                  </span>

                  <div className="flex flex-wrap gap-2">
                    {item.refIds.map((ref) => (
                      <a
                        key={ref.refId}
                        href={`#ref-${ref.refId}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onJumpToRef(ref.refId);
                        }}
                        aria-label={`Lihat referensi ${ref.refId}: ${ref.label}`}
                        className="text-xs font-semibold text-[#17594A] bg-white border border-[#E6E2DC] px-2 py-0.5 rounded-[2px] hover:border-[#17594A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A]"
                      >
                        [{ref.refId}] {ref.label}
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
