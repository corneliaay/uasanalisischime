import { ArrowRight } from 'lucide-react';

export default function HeroSection() {
  return (
    <>
      {/* #beranda: Pembuka & Grid 3 Kartu Artikel Unggulan */}
      <section id="beranda" className="bg-[#FAF9F7] border-b border-[#E6E2DC] py-12 sm:py-16 px-4 sm:px-6">
        <div className="mx-auto max-w-[1120px]">
          <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
            <p className="text-xs uppercase tracking-[0.16em] text-[#595959] font-medium mb-3">
              Studi Kasus Perbankan Digital · Amerika Serikat
            </p>
            <h1 className="font-serif-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.18] tracking-tight text-[#1F1F1F] text-balance">
              Model Bank Digital Berbasis Kemitraan Fintech:{' '}
              <em className="italic font-normal text-[#17594A]">
                Analisis Layanan Chime Financial
              </em>{' '}
              di Amerika Serikat
            </h1>
          </div>

          {/* Grid 3 Kartu Artikel Unggulan — kartu tengah lebih tinggi/menonjol */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            {/* Kartu Kiri (Tinggi standar) */}
            <article className="bg-white border border-[#E6E2DC] rounded-[3px] flex flex-col justify-between h-full md:min-h-[430px]">
              <div>
                <div className="bg-[#FAF9F7] border-b border-[#E6E2DC] p-5">
                  <svg
                    viewBox="0 0 320 140"
                    className="w-full h-36"
                    role="img"
                    aria-label="Ilustrasi editorial arsitektur kemitraan BaaS"
                  >
                    <rect x="20" y="34" width="84" height="72" rx="3" fill="#FFFFFF" stroke="#1F1F1F" strokeWidth="1.2" />
                    <text x="62" y="66" textAnchor="middle" fill="#1F1F1F" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                      Aplikasi
                    </text>
                    <text x="62" y="84" textAnchor="middle" fill="#17594A" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                      Chime UI
                    </text>
                    <line x1="104" y1="70" x2="196" y2="46" stroke="#17594A" strokeWidth="1.4" strokeDasharray="4 4" />
                    <line x1="104" y1="70" x2="196" y2="94" stroke="#17594A" strokeWidth="1.4" strokeDasharray="4 4" />
                    <rect x="132" y="58" width="38" height="22" rx="2" fill="#FFFFFF" stroke="#17594A" strokeWidth="1.2" />
                    <text x="151" y="73" textAnchor="middle" fill="#17594A" fontSize="9" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                      API
                    </text>
                    <rect x="196" y="22" width="104" height="42" rx="3" fill="#FFFFFF" stroke="#1F1F1F" strokeWidth="1.2" />
                    <text x="248" y="47" textAnchor="middle" fill="#1F1F1F" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                      The Bancorp Bank
                    </text>
                    <rect x="196" y="76" width="104" height="42" rx="3" fill="#FFFFFF" stroke="#1F1F1F" strokeWidth="1.2" />
                    <text x="248" y="101" textAnchor="middle" fill="#1F1F1F" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                      Stride Bank
                    </text>
                  </svg>
                </div>

                <div className="p-6">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#17594A] font-semibold">
                    Pengantar &amp; Latar Belakang · Bagian 01
                  </p>
                  <h2 className="mt-2 font-serif-editorial text-xl font-semibold leading-snug text-[#1F1F1F]">
                    Neobank Tanpa Cabang, Bank Mitra di Balik Layar
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.68] text-[#595959]">
                    Perbankan bergeser dari cabang fisik ke layanan digital. Bagaimana sebuah perusahaan yang mengaku bukan bank bisa melayani jutaan nasabah dan tercatat di Nasdaq?
                  </p>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-[#E6E2DC] flex items-center justify-between text-xs text-[#595959]">
                <span>5 Istilah Kunci · 7 Sitasi</span>
                <a
                  href="#pengantar"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#17594A] hover:text-[#114438] underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A] rounded-[2px]"
                >
                  <span>Baca bagian ini</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>

            {/* Kartu Tengah (Lebih tinggi & menonjol) */}
            <article className="bg-white border border-[#17594A] rounded-[3px] flex flex-col justify-between h-full md:min-h-[480px] md:-my-3">
              <div>
                <div className="bg-[#FAF9F7] border-b border-[#E6E2DC] p-6">
                  <svg
                    viewBox="0 0 320 172"
                    className="w-full h-44"
                    role="img"
                    aria-label="Ilustrasi editorial linimasa sejarah Chime 2012 hingga 2027"
                  >
                    <line x1="24" y1="128" x2="296" y2="128" stroke="#E6E2DC" strokeWidth="1.5" />
                    <path
                      d="M34 118 L92 104 L152 80 L212 52 L286 30"
                      fill="none"
                      stroke="#17594A"
                      strokeWidth="2"
                    />
                    {[
                      { x: 34, y: 118, yr: '2012' },
                      { x: 92, y: 104, yr: '2019' },
                      { x: 152, y: 80, yr: '2021' },
                      { x: 212, y: 52, yr: '2025' },
                      { x: 286, y: 30, yr: '2026' },
                    ].map((pt) => (
                      <g key={pt.yr}>
                        <circle cx={pt.x} cy={pt.y} r="4.5" fill="#17594A" />
                        <text x={pt.x} y="148" textAnchor="middle" fill="#595959" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                          {pt.yr}
                        </text>
                      </g>
                    ))}
                    <text x="212" y="38" textAnchor="middle" fill="#1F1F1F" fontSize="9.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                      IPO CHYM
                    </text>
                    <text x="272" y="18" textAnchor="middle" fill="#17594A" fontSize="9.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                      US$718 Jt
                    </text>
                  </svg>
                </div>

                <div className="p-6 sm:p-7">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#17594A] font-semibold">
                    Sejarah &amp; Transformasi · 15 Tonggak
                  </p>
                  <h2 className="mt-2 font-serif-editorial text-2xl font-semibold leading-snug text-[#1F1F1F]">
                    Dari Startup San Francisco 2012 ke Nasdaq dan Akuisisi Stride Bank
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.7] text-[#595959]">
                    Menelusuri perjalanan dari peluncuran mobile-first 2014, puncak valuasi Seri G US$25 miliar, pencatatan saham CHYM pada Juni 2025, hingga kesepakatan akuisisi Stride Bank senilai US$590 juta.
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-7 py-4 border-t border-[#E6E2DC] bg-[#FAF9F7] flex items-center justify-between text-xs text-[#595959]">
                <span>2012–2027 · Grafik Pendapatan</span>
                <a
                  href="#sejarah"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#17594A] hover:text-[#114438] underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A] rounded-[2px]"
                >
                  <span>Telusuri sejarah</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>

            {/* Kartu Kanan (Tinggi standar) */}
            <article className="bg-white border border-[#E6E2DC] rounded-[3px] flex flex-col justify-between h-full md:min-h-[430px]">
              <div>
                <div className="bg-[#FAF9F7] border-b border-[#E6E2DC] p-5">
                  <svg
                    viewBox="0 0 320 140"
                    className="w-full h-36"
                    role="img"
                    aria-label="Ilustrasi editorial AI dan tata kelola risiko"
                  >
                    <rect x="28" y="24" width="118" height="92" rx="3" fill="#FFFFFF" stroke="#17594A" strokeWidth="1.2" />
                    <text x="87" y="54" textAnchor="middle" fill="#17594A" fontSize="10" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                      Sisi Kesuksesan
                    </text>
                    <text x="87" y="74" textAnchor="middle" fill="#1F1F1F" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                      AWS · Agen AI Jade
                    </text>
                    <text x="87" y="92" textAnchor="middle" fill="#595959" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">
                      70% Interaksi · -60% Biaya
                    </text>

                    <rect x="174" y="24" width="118" height="92" rx="3" fill="#FFFFFF" stroke="#1F1F1F" strokeWidth="1.2" />
                    <text x="233" y="54" textAnchor="middle" fill="#1F1F1F" fontSize="10" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                      Risiko &amp; Sanksi
                    </text>
                    <text x="233" y="74" textAnchor="middle" fill="#1F1F1F" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                      DFPI &amp; CFPB
                    </text>
                    <text x="233" y="92" textAnchor="middle" fill="#595959" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">
                      US$7,05+ Jt · Koreksi &gt;50%
                    </text>
                  </svg>
                </div>

                <div className="p-6">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#17594A] font-semibold">
                    Analisis Kritis · 7 Catatan Risiko
                  </p>
                  <h2 className="mt-2 font-serif-editorial text-xl font-semibold leading-snug text-[#1F1F1F]">
                    Dualisme Kinerja: Agen AI Jade, Koreksi Valuasi, &amp; Sanksi US$7,05+ Juta
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.68] text-[#595959]">
                    Membedah sisi keberhasilan infrastruktur teknologi sekaligus celah kepatuhan konsumen, sanksi regulator, gugatan biometrik, dan restrukturisasi 2022–2026.
                  </p>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-[#E6E2DC] flex items-center justify-between text-xs text-[#595959]">
                <span>2022–2026 · 3 Opini Kritis</span>
                <a
                  href="#risiko-kegagalan"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#17594A] hover:text-[#114438] underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A] rounded-[2px]"
                >
                  <span>Lihat analisis</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* #pengantar: Bagian 01 Pengantar */}
      <section id="pengantar" className="py-14 sm:py-20 px-4 sm:px-6 border-b border-[#E6E2DC] bg-white">
        <div className="mx-auto max-w-[960px]">
          <p className="text-xs uppercase tracking-[0.14em] text-[#595959] font-medium mb-3">
            Bagian 01 · Pengantar
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="text-[17px] sm:text-lg leading-[1.8] text-[#1F1F1F] max-w-[70ch] first-letter:font-serif-editorial first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.9] first-letter:text-[#17594A]">
                Perbankan bergeser dari cabang fisik ke layanan digital. Bagaimana sebuah perusahaan yang mengaku bukan bank bisa melayani jutaan nasabah dan tercatat di Nasdaq? Artikel ini membahas profil, sejarah, dan cara kerja Chime sebagai contoh model perbankan digital berbasis kemitraan fintech.
              </p>

              <div className="mt-7 pt-5 border-t border-[#E6E2DC] flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
                <a
                  href="#latar-belakang"
                  className="editorial-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A] rounded-[2px]"
                >
                  Baca latar belakang →
                </a>
                <a
                  href="#sejarah"
                  className="editorial-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A] rounded-[2px]"
                >
                  Telusuri sejarah ke Nasdaq →
                </a>
                <a
                  href="#teknologi"
                  className="editorial-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A] rounded-[2px]"
                >
                  Pelajari cara kerja teknologi →
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <figure>
                <div
                  role="img"
                  aria-label="Ilustrasi perbankan digital dan neobank Chime yang menghubungkan aplikasi seluler fintech dengan bank mitra berlisensi FDIC"
                  className="bg-[#FAF9F7] border border-[#E6E2DC] rounded-[3px] p-5"
                >
                  <svg viewBox="0 0 380 230" className="w-full h-auto" aria-hidden="true">
                    <rect x="20" y="50" width="110" height="130" rx="4" fill="#17594A" />
                    <rect x="34" y="70" width="82" height="10" rx="2" fill="#FFFFFF" fillOpacity="0.9" />
                    <rect x="34" y="90" width="58" height="7" rx="2" fill="#FFFFFF" fillOpacity="0.6" />
                    <rect x="34" y="116" width="82" height="44" rx="3" fill="#FFFFFF" />
                    <text x="75" y="142" textAnchor="middle" fill="#1F1F1F" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                      Aplikasi Chime
                    </text>

                    <path
                      d="M134 115 C170 115, 188 74, 232 74"
                      stroke="#17594A"
                      strokeWidth="1.8"
                      strokeDasharray="4 4"
                      fill="none"
                    />
                    <path
                      d="M134 115 C170 115, 188 158, 232 158"
                      stroke="#17594A"
                      strokeWidth="1.8"
                      strokeDasharray="4 4"
                      fill="none"
                    />
                    <rect x="155" y="102" width="54" height="24" rx="2" fill="#FFFFFF" stroke="#17594A" strokeWidth="1.2" />
                    <text x="182" y="118" textAnchor="middle" fill="#17594A" fontSize="10" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                      API
                    </text>

                    <rect x="234" y="40" width="126" height="64" rx="3" fill="#FFFFFF" stroke="#1F1F1F" strokeWidth="1.2" />
                    <text x="248" y="68" fill="#1F1F1F" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                      The Bancorp Bank
                    </text>
                    <text x="248" y="88" fill="#17594A" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                      Bank Mitra · FDIC
                    </text>

                    <rect x="234" y="126" width="126" height="64" rx="3" fill="#FFFFFF" stroke="#1F1F1F" strokeWidth="1.2" />
                    <text x="248" y="154" fill="#1F1F1F" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                      Stride Bank
                    </text>
                    <text x="248" y="174" fill="#17594A" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                      Bank Mitra · FDIC
                    </text>
                  </svg>
                </div>
                <figcaption className="mt-2.5 text-xs italic text-[#595959]">
                  Fig. 1 — Model kemitraan perbankan digital: Chime mengelola aplikasi, sementara The Bancorp Bank dan Stride Bank menyediakan layanan rekening.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
