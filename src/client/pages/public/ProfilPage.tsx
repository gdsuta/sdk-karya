import React from 'react';
import { Link } from 'react-router-dom';
import { Award, BookOpen, CheckCircle2, Users } from 'lucide-react';
import { CHARACTER_PILLARS, SCHOOL_INFO, SCHOOL_MISSIONS } from '../../data/schoolData';

export function ProfilPage() {
  return (
    <div>
      {/* Hero Split */}
      <section className="bg-[#fafcff] py-16 lg:py-20 px-4 sm:px-6 lg:px-8 border-b border-[#0f172a]/10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <img
              src={SCHOOL_INFO.images.profilHero}
              alt="Murid SDK Karya Singaraja"
              className="w-full rounded-2xl shadow-lg object-cover aspect-[4/3]"
            />
          </div>
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1e3a8a] mb-3">
              Portal Resmi Sekolah
            </p>
            <h1 className="font-serif-display text-3xl sm:text-5xl text-[#0f172a] leading-[1.2] mb-6">
              Pendidikan Berkarakter, <span className="text-[#1e3a8a]">Unggul dalam Teknologi</span>
            </h1>
            <p className="text-base text-[#0f172a]/80 leading-relaxed mb-8">
              Membentuk generasi berkarakter, kreatif, dan berprestasi dengan memadukan pendidikan berkualitas dan pemanfaatan teknologi dalam pembelajaran.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/fasilitas-sekolah"
                className="px-6 py-3 rounded-lg bg-[#facc15] text-[#0f172a] font-semibold text-sm hover:bg-[#eab308] transition-colors"
              >
                Pelajari Fasilitas
              </Link>
              <Link
                to="/masuk"
                className="px-6 py-3 rounded-lg bg-[#0f172a] text-white font-semibold text-sm hover:bg-[#1e293b] transition-colors"
              >
                Akses Portal LMS
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Branding SDK TETRALOGI */}
      <section className="bg-[#e7e9ed] py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1e3a8a] mb-2">
            Tagline & Branding Sekolah
          </p>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-[#0f172a] mb-6">
            “{SCHOOL_INFO.branding}” — {SCHOOL_INFO.tagline}
          </h2>
          <div className="space-y-4 text-[#0f172a]/85 leading-relaxed">
            <p>
              SDK Karya Singaraja mengusung branding <strong>“SDK TETRALOGI”</strong> dengan tagline{' '}
              <strong>“Terdepan dalam Karakter, Termapan dalam Teknologi.”</strong> Branding ini menjadi arah sekaligus komitmen sekolah dalam menyelenggarakan pendidikan yang tidak hanya berfokus pada pencapaian akademik, tetapi juga pada pembentukan karakter yang kuat serta penguasaan teknologi secara bijaksana.
            </p>
            <p>
              Nilai <strong>Terdepan dalam Karakter</strong> diwujudkan melalui pembiasaan budaya positif, penguatan nilai-nilai keimanan, kedisiplinan, kejujuran, tanggung jawab, kepedulian, dan semangat gotong royong dalam kehidupan sehari-hari di lingkungan sekolah.
            </p>
            <p>
              Sementara itu, nilai <strong>Termapan dalam Teknologi</strong> diwujudkan melalui pemanfaatan teknologi digital sebagai bagian dari proses pembelajaran, pengembangan kompetensi guru, peningkatan literasi digital murid, serta pengelolaan sekolah yang adaptif terhadap perkembangan zaman.
            </p>
          </div>
        </div>
      </section>

      {/* Visi dan Misi */}
      <section className="bg-[#fafcff] py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1e3a8a] mb-2">
              Arah Institusi
            </p>
            <h2 className="font-serif-display text-3xl sm:text-5xl text-[#0f172a] mb-6">
              Visi dan <span className="text-[#1e3a8a]">Misi Sekolah</span>
            </h2>
            <div className="bg-[#0f172a] text-white rounded-2xl p-8 shadow-md">
              <div className="text-xs uppercase tracking-[0.2em] text-[#facc15] font-semibold mb-3">
                Visi Sekolah
              </div>
              <p className="font-serif-display text-xl sm:text-2xl italic leading-relaxed">
                “Berkualitas dalam mengembangkan insan yang cerdas, mandiri dan berkarakter”
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#0f172a]/10 p-8 shadow-xs">
            <h3 className="font-serif-display text-2xl text-[#0f172a] mb-6">Misi Sekolah</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SCHOOL_MISSIONS.map((mission, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-4 rounded-xl bg-[#fafcff] border border-[#0f172a]/8"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#1e3a8a] shrink-0 mt-0.5" />
                  <span className="text-sm text-[#0f172a]/90 leading-relaxed">{mission}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Empat Pilar Karakter */}
      <section className="bg-[#0f172a] text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs uppercase tracking-[0.2em] text-[#facc15] font-semibold mb-2">
              Pilar Utama
            </p>
            <h2 className="font-serif-display text-3xl sm:text-5xl mb-3">
              Empat Nilai Karakter Siswa
            </h2>
            <p className="text-sm text-white/75">
              Landasan moral yang ditanamkan secara konsisten dalam setiap aktivitas harian dan dinilai dalam Rapor Perkembangan Karakter.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CHARACTER_PILLARS.map((pillar) => (
              <div
                key={pillar.code}
                className="rounded-xl bg-white/5 border border-white/10 p-6 hover:border-[#facc15]/60 transition-colors"
              >
                <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-[#facc15] mb-3">
                  {pillar.code}
                </span>
                <h3 className="font-serif-display text-2xl text-white mb-3">{pillar.name}</h3>
                <p className="text-sm text-white/75 leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tenaga Pendidik & Kurikulum */}
      <section className="bg-[#fafcff] py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <img
                src={SCHOOL_INFO.images.profilTeachers}
                alt="Tenaga Pendidik SDK Karya Singaraja"
                className="w-full rounded-2xl shadow-md object-cover aspect-[3/2]"
              />
            </div>
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#1e3a8a] mb-3">
                <Users className="w-4 h-4" /> Tenaga Pendidik & Kependidikan
              </div>
              <h2 className="font-serif-display text-3xl text-[#0f172a] mb-4">
                Profesional, Kolaboratif, dan Berkomitmen
              </h2>
              <p className="text-sm text-[#0f172a]/80 leading-relaxed mb-6">
                Saat ini sekolah memiliki <strong>22 tenaga pendidik</strong> yang terdiri atas <strong>2 Magister (S2)</strong> dan <strong>20 Sarjana (S1)</strong>, serta didukung oleh <strong>8 tenaga kependidikan</strong> untuk memastikan kelancaran administrasi dan pelayanan sekolah terbaik bagi murid dan orang tua.
              </p>
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-[#e7e9ed] text-center">
                  <div className="font-serif-display text-2xl font-bold text-[#1e3a8a]">22</div>
                  <div className="text-xs text-[#0f172a]/75">Tenaga Pendidik</div>
                </div>
                <div className="p-4 rounded-xl bg-[#e7e9ed] text-center">
                  <div className="font-serif-display text-2xl font-bold text-[#1e3a8a]">2 S2 · 20 S1</div>
                  <div className="text-xs text-[#0f172a]/75">Kualifikasi Guru</div>
                </div>
                <div className="p-4 rounded-xl bg-[#e7e9ed] text-center">
                  <div className="font-serif-display text-2xl font-bold text-[#1e3a8a]">8</div>
                  <div className="text-xs text-[#0f172a]/75">Staf Kependidikan</div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#1e3a8a] mb-3">
                <BookOpen className="w-4 h-4" /> Kurikulum dan Pembelajaran
              </div>
              <h2 className="font-serif-display text-3xl text-[#0f172a] mb-4">
                Kurikulum Merdeka, Karakter & Kearifan Lokal Bali
              </h2>
              <p className="text-sm text-[#0f172a]/80 leading-relaxed mb-4">
                SDK Karya Singaraja menerapkan <strong>Kurikulum Merdeka</strong> yang kontekstual, kolaboratif, dan berpusat pada murid. Pembelajaran terintegrasi dengan penguatan karakter (Disiplin, Jujur, Terampil, Mandiri), literasi digital melalui Learning Portal (LMS), serta muatan lokal Bahasa dan Budaya Bali.
              </p>
              <div className="flex items-center gap-3 p-4 rounded-xl bg-[#1e3a8a]/5 border border-[#1e3a8a]/15">
                <Award className="w-6 h-6 text-[#1e3a8a] shrink-0" />
                <p className="text-xs text-[#0f172a]/85">
                  Terakreditasi <strong>A</strong> oleh BAN-S/M dengan 4 Program Unggulan dan 15 Ekstrakurikuler pengembangan bakat.
                </p>
              </div>
            </div>
            <div className="lg:col-span-6 order-1 lg:order-2">
              <img
                src={SCHOOL_INFO.images.profilCurriculum}
                alt="Pembelajaran SDK Karya Singaraja"
                className="w-full rounded-2xl shadow-md object-cover aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
