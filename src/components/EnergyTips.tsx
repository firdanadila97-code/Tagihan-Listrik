import { useState } from 'react';
import {
  Thermometer,
  PlugZap,
  Sun,
  Award,
  Lightbulb,
  Timer,
  Check,
  RotateCcw,
} from 'lucide-react';
import { ENERGY_TIPS, type EnergyTip } from '../data/ecoData';

const CATEGORIES = ['Semua', 'Pendingin', 'Pencahayaan', 'Perangkat'] as const;
type FilterCategory = (typeof CATEGORIES)[number];

function TipIcon({ name }: { name: EnergyTip['iconName'] }) {
  const cls = 'w-5 h-5 text-[#065F46]';
  switch (name) {
    case 'thermometer':
      return <Thermometer className={cls} />;
    case 'plug':
      return <PlugZap className={cls} />;
    case 'sun':
      return <Sun className={cls} />;
    case 'award':
      return <Award className={cls} />;
    case 'lightbulb':
      return <Lightbulb className={cls} />;
    case 'timer':
      return <Timer className={cls} />;
  }
}

export default function EnergyTips() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('Semua');
  const [adoptedIds, setAdoptedIds] = useState<string[]>(['ac-25', 'switch-led']);

  const filteredTips =
    activeCategory === 'Semua'
      ? ENERGY_TIPS
      : ENERGY_TIPS.filter((tip) => tip.category === activeCategory);

  const toggleAdopt = (id: string) => {
    setAdoptedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Compounding realistic cap (max ~48% from behavioral + appliance habits)
  const combinedSavingPercent = Math.min(
    48,
    ENERGY_TIPS.filter((t) => adoptedIds.includes(t.id)).reduce(
      (sum, t) => sum + Math.round(t.savingPercentValue * 0.7),
      0
    )
  );

  return (
    <section id="tips-hemat" className="py-16 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#10B981] mb-2">
              Edukasi Efisiensi Harian
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900">
              Enam Langkah Praktis Menekan Konsumsi Listrik Rumah Tangga
            </h2>
            <p className="text-base text-slate-600 mt-3 leading-relaxed">
              Perubahan kecil pada kebiasaan harian dan pemilihan perangkat memberi
              dampak langsung pada tagihan bulanan. Tandai tips yang ingin Anda terapkan
              untuk melihat estimasi penghematan gabungan.
            </p>
          </div>

          {/* Interactive Filter Segmented Control */}
          <div
            role="tablist"
            aria-label="Filter kategori tips hemat energi"
            className="inline-flex items-center gap-1 p-1 bg-slate-200/75 rounded-xl self-start lg:self-auto overflow-x-auto max-w-full"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#10B981] ${
                    isActive
                      ? 'bg-white text-[#065F46] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Checklist Summary Bar */}
        <div className="mb-8 px-5 py-4 bg-white border border-slate-200 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <div>
              <span className="text-xs font-medium text-slate-500 block">
                Kebiasaan Dipilih
              </span>
              <span className="font-mono tabular-nums text-base font-semibold text-slate-900">
                {adoptedIds.length} dari {ENERGY_TIPS.length} langkah
              </span>
            </div>
            <div className="h-8 w-px bg-slate-200 hidden sm:block" aria-hidden="true" />
            <div>
              <span className="text-xs font-medium text-slate-500 block">
                Estimasi Penghematan Gabungan
              </span>
              <span className="font-mono tabular-nums text-base font-semibold text-[#065F46]">
                Sekitar {combinedSavingPercent}% per bulan
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {adoptedIds.length > 0 && (
              <button
                type="button"
                onClick={() => setAdoptedIds([])}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Pilihan</span>
              </button>
            )}
            <a
              href="#kalkulator"
              className="inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-semibold text-[#065F46] bg-emerald-50 hover:bg-emerald-100/80 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Hitung di Kalkulator
            </a>
          </div>
        </div>

        {/* 6 Practical Tip Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTips.map((tip) => {
            const isAdopted = adoptedIds.includes(tip.id);
            return (
              <article
                key={tip.id}
                className={`group flex flex-col justify-between bg-white rounded-2xl p-6 border transition-all duration-200 hover:-translate-y-0.5 ${
                  isAdopted
                    ? 'border-[#10B981] shadow-sm'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  {/* Clean Metadata Row (No Static Pills) */}
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                      <span className="font-mono tabular-nums text-[#065F46] font-semibold">
                        {tip.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{tip.category}</span>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
                      <TipIcon name={tip.iconName} />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 leading-snug mb-2.5">
                    {tip.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {tip.description}
                  </p>

                  <p className="text-xs text-slate-700 bg-slate-50 rounded-xl px-3.5 py-2.5 leading-relaxed">
                    <span className="font-semibold text-[#065F46]">Langkah cepat: </span>
                    {tip.actionStep}
                  </p>
                </div>

                {/* Bottom Savings Metric & Interactive Checklist Button */}
                <div className="mt-6 pt-4 border-t border-slate-100">
                  <div className="flex items-center justify-between gap-3 mb-2.5">
                    <span className="text-xs font-medium text-slate-500">
                      Estimasi hemat daya
                    </span>
                    <span className="font-mono tabular-nums text-sm font-semibold text-[#065F46]">
                      Hemat {tip.savingRange}
                    </span>
                  </div>

                  {/* Subtle Savings Impact Bar */}
                  <div
                    className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mb-4"
                    aria-hidden="true"
                  >
                    <div
                      className="h-full bg-[#10B981] rounded-full transition-all duration-300"
                      style={{ width: `${Math.min(100, tip.savingPercentValue * 4)}%` }}
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleAdopt(tip.id)}
                    aria-pressed={isAdopted}
                    className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-xl transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981] ${
                      isAdopted
                        ? 'bg-[#065F46] text-white hover:bg-[#054d39]'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                    }`}
                  >
                    {isAdopted ? (
                      <>
                        <Check className="w-4 h-4 text-[#F59E0B]" />
                        <span>Sudah Masuk Rencana Hemat</span>
                      </>
                    ) : (
                      <span>Tandai untuk Diterapkan</span>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
