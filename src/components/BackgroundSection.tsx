import { DEFINITIONS } from '../data/caseStudyData';

interface BackgroundSectionProps {
  onJumpToRef: (refId: number) => void;
}

export default function BackgroundSection({ onJumpToRef }: BackgroundSectionProps) {
  const CiteLink = ({ label, refId }: { label: string; refId: number }) => (
    <sup className="ml-0.5 mr-0.5">
      <a
        href={`#ref-${refId}`}
        onClick={(e) => {
          e.preventDefault();
          onJumpToRef(refId);
        }}
        aria-label={`Lihat referensi ${refId}: ${label}`}
        className="inline-block px-1 py-0.5 text-[11px] font-semibold text-[#17594A] bg-[#FAF9F7] border border-[#E6E2DC] rounded-[2px] hover:border-[#17594A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A]"
      >
        {label}
      </a>
    </sup>
  );

  return (
    <section id="latar-belakang" className="py-14 sm:py-20 px-4 sm:px-6 border-b border-[#E6E2DC] bg-white">
      <div className="mx-auto max-w-[960px]">
        <p className="text-xs uppercase tracking-[0.14em] text-[#595959] font-medium mb-2">
          Bagian 01 · Latar Belakang
        </p>
        <h2 className="font-serif-editorial text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.18] text-[#1F1F1F] text-balance">
          Mengapa{' '}
          <em className="italic font-normal text-[#17594A]">Perbankan Digital</em>{' '}
          Berubah?
        </h2>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Kolom Prosa */}
          <div className="lg:col-span-7 space-y-5 text-[16px] sm:text-[17px] leading-[1.78] text-[#1F1F1F] max-w-[70ch]">
            <p>
              Industri perbankan dalam beberapa dekade terakhir bergeser dari layanan yang bertumpu pada kantor cabang menuju layanan digital. Pergeseran ini didorong oleh kemajuan teknologi, perubahan perilaku nasabah, dan masuknya perusahaan teknologi finansial atau fintech ke pasar jasa keuangan{' '}
              <CiteLink label="Meier et al., 2023 [3]" refId={3} />
              <CiteLink label="Lynn et al., 2019 [2]" refId={2} />.
            </p>

            <p>
              Lynn et al. (2019) <CiteLink label="[2]" refId={2} /> memandang fintech sebagai penerapan teknologi pada layanan keuangan yang melahirkan model bisnis, proses, dan produk baru, sehingga bank konvensional perlu menyesuaikan strategi mereka.
            </p>

            <p>
              Salah satu hasilnya adalah neobank, yaitu penyedia layanan perbankan yang beroperasi sepenuhnya secara daring tanpa cabang fisik. Menurut Shanti et al. (2024) <CiteLink label="[4]" refId={4} />, transformasi digital seperti ini memungkinkan struktur biaya yang lebih efisien. Di sisi lain, digitalisasi berdampak pada berkurangnya kantor cabang (<em>de-branching</em>) dan mengubah persepsi serta kepuasan nasabah{' '}
              <CiteLink label="Carbó-Valverde et al., 2024 [1]" refId={1} />.
            </p>

            <p>
              Amerika Serikat dipilih karena pasarnya besar dan kompetitif, serta menjadi tempat tumbuhnya banyak neobank. Chime menonjol karena menjalankan{' '}
              <a href="#profil" className="editorial-link">
                model kemitraan
              </a>
              : Chime memegang antarmuka aplikasi dan pengalaman pengguna, sedangkan rekening dan simpanan dikelola bank berlisensi mitra, yaitu The Bancorp Bank dan Stride Bank{' '}
              <CiteLink label="Chime Financial, Inc., 2026 [5]" refId={5} />.
            </p>

            <p>
              Chime berdiri pada 2012, diluncurkan ke publik pada 2014, dan tercatat di Nasdaq pada Juni 2025{' '}
              <CiteLink label="Davis Polk, 2025 [7]" refId={7} /> (lihat{' '}
              <a href="#sejarah" className="editorial-link">
                linimasa sejarah
              </a>
              ). Pada kuartal III 2026, Chime melaporkan 10,9 juta Active Members dan pendapatan US$718 juta, serta laba bersih menurut GAAP selama tiga kuartal berturut-turut{' '}
              <CiteLink label="Chime Financial, Inc., 2026 [5]" refId={5} />.
            </p>

            <p>
              Studi kasus ini menelaah bagaimana Chime menjalankan layanan perbankan digital berbasis fintech di Amerika Serikat, mulai dari konsep dan{' '}
              <a href="#teknologi" className="editorial-link">
                cara kerja teknologinya
              </a>{' '}
              hingga implikasinya bagi efisiensi, jangkauan layanan, dan risiko ketergantungan pada bank mitra.
            </p>
          </div>

          {/* Kotak Definisi 5 Istilah Kunci */}
          <aside
            className="lg:col-span-5 editorial-paper p-6 sm:p-7"
            aria-label="Kotak definisi istilah kunci"
          >
            <p className="text-xs uppercase tracking-[0.14em] text-[#595959] font-medium mb-1">
              Glosarium
            </p>
            <h3 className="font-serif-editorial text-xl font-semibold text-[#1F1F1F] pb-4 border-b border-[#E6E2DC]">
              Definisi Istilah Kunci
            </h3>
            <dl className="divide-y divide-[#E6E2DC]">
              {DEFINITIONS.map((def) => (
                <div key={def.term} className="py-4 first:pt-4 last:pb-0">
                  <dt className="text-[15px] font-semibold text-[#17594A]">
                    {def.term}
                  </dt>
                  <dd className="mt-1 text-[14px] leading-[1.68] text-[#595959]">
                    {def.definition}{' '}
                    <CiteLink label={`${def.citationLabel} [${def.refId}]`} refId={def.refId} />.
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
