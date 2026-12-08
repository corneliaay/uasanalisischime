import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PROFILE_CARDS, ProfileCardItem } from '../data/caseStudyData';

export default function ProfileCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedCard, setSelectedCard] = useState<ProfileCardItem | null>(null);

  const total = PROFILE_CARDS.length;

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCard(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section id="profil" className="py-14 sm:py-20 px-4 sm:px-6 border-b border-[#E6E2DC] bg-[#FAF9F7]">
      <div className="mx-auto max-w-[960px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-[#595959] font-medium mb-2">
              Bagian 06 · Profil Chime Financial
            </p>
            <h2 className="font-serif-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#1F1F1F]">
              Mengenal{' '}
              <em className="italic font-normal text-[#17594A]">Chime</em>{' '}
              Lebih Dekat
            </h2>
          </div>

          {/* Prev / Next Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Kartu profil sebelumnya"
              className="w-10 h-10 bg-white border border-[#E6E2DC] rounded-[3px] flex items-center justify-center text-[#1F1F1F] hover:border-[#17594A] hover:text-[#17594A] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Kartu profil berikutnya"
              className="w-10 h-10 bg-white border border-[#E6E2DC] rounded-[3px] flex items-center justify-center text-[#1F1F1F] hover:border-[#17594A] hover:text-[#17594A] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Selector Strip for all 5 profile cards */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-5 gap-2">
          {PROFILE_CARDS.map((card, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-current={isActive ? 'true' : undefined}
                className="text-left p-3 rounded-[3px] border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A]"
                style={{
                  backgroundColor: isActive ? '#17594A' : '#FFFFFF',
                  borderColor: isActive ? '#17594A' : '#E6E2DC',
                  color: isActive ? '#FFFFFF' : '#1F1F1F',
                }}
              >
                <span
                  className="block text-[11px] font-semibold uppercase tracking-[0.1em] tabular-nums"
                  style={{ color: isActive ? '#E6E2DC' : '#595959' }}
                >
                  0{index + 1} / 0{total}
                </span>
                <span className="mt-1 block text-sm font-semibold truncate">
                  {card.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Highlight Card + Grid of all 5 cards */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROFILE_CARDS.map((card, index) => {
            const isFocused = index === activeIndex;
            return (
              <article
                key={card.id}
                onClick={() => setActiveIndex(index)}
                className={`bg-white p-6 rounded-[3px] border flex flex-col justify-between transition-colors ${
                  index === 0 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
                style={{
                  borderColor: isFocused ? '#17594A' : '#E6E2DC',
                }}
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#17594A] tabular-nums">
                    0{index + 1} / 0{total} · {card.title}
                  </p>
                  <h3 className="mt-2 font-serif-editorial text-xl font-semibold text-[#1F1F1F]">
                    {card.detailHeading}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-[#595959]">
                    {card.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E6E2DC]">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveIndex(index);
                      setSelectedCard(card);
                    }}
                    className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold rounded-[3px] border border-[#17594A] text-[#17594A] bg-white hover:bg-[#17594A] hover:text-white cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A]"
                  >
                    Lihat detail
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Accessible Detail Modal */}
      {selectedCard && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="profile-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45"
          onClick={() => setSelectedCard(null)}
        >
          <div
            className="bg-white border border-[#E6E2DC] rounded-[3px] max-w-lg w-full p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCard(null)}
              aria-label="Tutup detail profil"
              className="absolute top-5 right-5 w-9 h-9 bg-[#FAF9F7] border border-[#E6E2DC] rounded-[3px] flex items-center justify-center text-[#1F1F1F] hover:border-[#17594A] hover:text-[#17594A] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A]"
            >
              <X className="w-4 h-4" />
            </button>

            <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#17594A]">
              {selectedCard.title}
            </p>

            <h3
              id="profile-modal-title"
              className="mt-2 font-serif-editorial text-2xl font-semibold text-[#1F1F1F] pr-10"
            >
              {selectedCard.detailHeading}
            </h3>

            <ul className="mt-5 space-y-3 border-t border-[#E6E2DC] pt-5">
              {selectedCard.detailPoints.map((pt, i) => (
                <li
                  key={i}
                  className="text-[15px] leading-[1.7] text-[#595959] flex items-start gap-2.5"
                >
                  <span className="text-[#17594A] font-semibold shrink-0 tabular-nums">
                    {i + 1}.
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}
