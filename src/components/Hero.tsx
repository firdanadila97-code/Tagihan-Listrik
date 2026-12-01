import { ArrowRight, ShoppingBag } from 'lucide-react';
import SafeImage from './SafeImage';
import { HERO_IMAGE_PATH, HERO_PROOF_STATS } from '../data/ecoData';

export default function Hero() {
  return (
    <section id="beranda" className="pt-10 pb-14 lg:pt-16 lg:pb-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* 2-Column Balanced Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-semibold text-[#065F46] tracking-wide mb-4">
              Teknologi Hijau untuk Hunian Indonesia
            </p>

            <h1 className="text-[clamp(2.25rem,3.8vw,3.5rem)] font-extrabold tracking-tight leading-[1.12] text-slate-900 mb-6">
              Tagihan Listrik Lebih Ringan, Masa Depan Bumi Lebih{' '}
              <span className="text-[#065F46]">Hijau.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-[54ch] mb-8">
              Ubah rumah Anda menjadi hunian hemat energi bersama EcoVolt Indonesia.
              Mulai dari kebiasaan praktis sehari-hari hingga pemanfaatan panel surya
              dan perangkat rumah pintar yang menurunkan tagihan PLN tanpa mengurangi
              kenyamanan keluarga.
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#tips-hemat"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#065F46] hover:bg-[#054d39] rounded-xl shadow-sm transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
              >
                <span>Pelajari Tips</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#produk"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#065F46] bg-white hover:bg-emerald-50/60 border border-slate-300 hover:border-[#10B981] rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
              >
                <ShoppingBag className="w-4 h-4 text-[#10B981]" />
                <span>Lihat Produk</span>
              </a>
            </div>
          </div>

          {/* Right Dominant Visual Anchor */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full rounded-2xl overflow-hidden bg-slate-200 border border-slate-200/80 shadow-md min-h-[290px] sm:min-h-[380px] lg:min-h-[440px]">
              <SafeImage
                src={HERO_IMAGE_PATH}
                alt="Rumah modern tropis Indonesia dengan panel surya atap dan pencahayaan rumah pintar"
                fallbackTitle="Hunian Pintar Bertenaga Surya"
                className="w-full h-full object-cover object-center"
              />
              {/* Measured Contrast Scrim Caption */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent px-6 pb-5 pt-16">
                <div className="flex flex-wrap items-end justify-between gap-4 text-white">
                  <div>
                    <p className="text-xs font-medium text-amber-300 mb-1">
                      Simulasi Hunian Tropis 2.200 VA
                    </p>
                    <p className="text-sm sm:text-base font-semibold leading-snug">
                      Integrasi Panel Surya Atap &amp; Kendali Daya Otomatis
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-200">Estimasi Produksi</p>
                    <p className="font-mono tabular-nums text-base sm:text-lg font-semibold text-emerald-300">
                      6,4 kWh / hari
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip */}
        <div className="mt-12 lg:mt-16 pt-8 pb-8 border-y border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {HERO_PROOF_STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <span className="font-mono tabular-nums text-2xl sm:text-[26px] font-semibold text-[#065F46] tracking-tight">
                {stat.value}
              </span>
              <span className="text-sm font-semibold text-slate-900 mt-1.5">
                {stat.label}
              </span>
              <span className="text-xs text-slate-500 mt-1 leading-relaxed">
                {stat.context}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
