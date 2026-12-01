import { useState } from 'react';
import { Sun, Wind, ArrowLeftRight, CheckCircle2, Leaf, ShieldCheck } from 'lucide-react';
import { RENEWABLE_OPTIONS, type RenewableOption } from '../data/ecoData';

type TabMode = 'solar' | 'wind' | 'compare';

function YieldChart({ option }: { option: RenewableOption }) {
  const maxKwh = 220;
  const barColor = option.id === 'solar' ? 'bg-[#F59E0B]' : 'bg-[#10B981]';
  const accentText = option.id === 'solar' ? 'text-amber-700' : 'text-[#065F46]';

  return (
    <div>
      <div className="flex items-baseline justify-between gap-4 mb-4">
        <div>
          <h4 className="text-sm font-bold text-slate-900">
            Ilustrasi Produksi Energi Bulanan
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            Estimasi kapasitas residensial 1,5 kW (satuan kWh)
          </p>
        </div>
        <span className={`font-mono tabular-nums text-xs font-semibold ${accentText}`}>
          {option.co2ReductionKgPerYear.toLocaleString('id-ID')} kg CO₂/thn
        </span>
      </div>

      <div className="grid grid-cols-6 gap-2.5 sm:gap-3 items-end h-40 pt-6 pb-2 border-b border-slate-200">
        {option.monthlyYield.map((item) => {
          const heightPercent = Math.round((item.kwh / maxKwh) * 100);
          return (
            <div key={item.month} className="flex flex-col items-center h-full justify-end">
              <span className="font-mono tabular-nums text-[11px] font-medium text-slate-600 mb-1.5">
                {item.kwh}
              </span>
              <div className="w-full max-w-[36px] h-full flex items-end bg-slate-100 rounded-t-md overflow-hidden">
                <div
                  className={`w-full rounded-t-md transition-all duration-300 ${barColor}`}
                  style={{ height: `${heightPercent}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-6 gap-2.5 sm:gap-3 mt-2 text-center">
        {option.monthlyYield.map((item) => (
          <span key={item.month} className="text-xs font-medium text-slate-500">
            {item.month}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function RenewableEnergy() {
  const [activeTab, setActiveTab] = useState<TabMode>('solar');

  const currentOption =
    activeTab === 'wind' ? RENEWABLE_OPTIONS.wind : RENEWABLE_OPTIONS.solar;

  return (
    <section
      id="energi-terbarukan"
      className="py-16 lg:py-24 bg-white border-y border-slate-200"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Segmented Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#10B981] mb-2">
              Kemandirian Energi Bersih
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900">
              Manfaat Energi Terbarukan: Panel Surya &amp; Tenaga Angin
            </h2>
            <p className="text-base text-slate-600 mt-3 leading-relaxed">
              Selain menghemat pemakaian, Anda dapat memproduksi listrik bersih sendiri
              di rumah. Pelajari cara kerja, manfaat jangka panjang, dan perbandingan
              potensi keduanya untuk iklim Indonesia.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Pilih sumber energi terbarukan"
            className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl self-start lg:self-auto overflow-x-auto max-w-full"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'solar'}
              onClick={() => setActiveTab('solar')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#10B981] ${
                activeTab === 'solar'
                  ? 'bg-[#065F46] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Sun className="w-4 h-4 text-[#F59E0B]" />
              <span>Panel Surya</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'wind'}
              onClick={() => setActiveTab('wind')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#10B981] ${
                activeTab === 'wind'
                  ? 'bg-[#065F46] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Wind className="w-4 h-4 text-[#10B981]" />
              <span>Turbin Angin</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'compare'}
              onClick={() => setActiveTab('compare')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#10B981] ${
                activeTab === 'compare'
                  ? 'bg-[#065F46] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ArrowLeftRight className="w-4 h-4" />
              <span>Bandingkan</span>
            </button>
          </div>
        </div>

        {/* Single Source Deep-Dive View (2-Column Architectural Layout) */}
        {activeTab !== 'compare' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Mechanism & How It Works */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <p className="text-xs font-semibold text-slate-500 mb-1.5">
                  {currentOption.subtitle}
                </p>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">
                  {currentOption.name}
                </h3>
                <p className="text-base text-slate-600 leading-relaxed">
                  {currentOption.tagline}
                </p>
                <p className="text-sm text-slate-700 mt-4 pt-4 border-t border-slate-100">
                  <span className="font-semibold text-[#065F46]">Ideal untuk: </span>
                  {currentOption.idealFor}
                </p>
              </div>

              {/* 3-Step Working Mechanism */}
              <div>
                <h4 className="text-sm font-bold text-slate-900 mb-4">
                  Cara Kerja Singkat
                </h4>
                <div className="divide-y divide-slate-200 border-y border-slate-200">
                  {currentOption.howItWorks.map((item) => (
                    <div key={item.step} className="py-4 flex items-start gap-4">
                      <span className="font-mono tabular-nums text-sm font-semibold text-[#065F46] mt-0.5 shrink-0">
                        {item.step}.
                      </span>
                      <div>
                        <h5 className="text-sm sm:text-base font-semibold text-slate-900">
                          {item.title}
                        </h5>
                        <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Long-Term Benefits */}
              <div>
                <h4 className="text-sm font-bold text-slate-900 mb-4">
                  Manfaat Jangka Panjang
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {currentOption.benefits.map((benefit) => (
                    <div
                      key={benefit.title}
                      className="bg-[#F9FAFB] rounded-xl p-4 border border-slate-200/80"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#10B981] mb-2.5" />
                      <h5 className="text-sm font-semibold text-slate-900 leading-snug mb-1.5">
                        {benefit.title}
                      </h5>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {benefit.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Statistical Illustration & Key Figures */}
            <div className="lg:col-span-5 bg-[#F9FAFB] rounded-2xl p-6 sm:p-7 border border-slate-200 space-y-7">
              {/* 3 Key Telemetry Metrics */}
              <div className="grid grid-cols-3 gap-4 pb-6 border-b border-slate-200">
                {currentOption.stats.map((stat) => (
                  <div key={stat.label}>
                    <span className="text-[11px] font-medium text-slate-500 block">
                      {stat.label}
                    </span>
                    <span className="font-mono tabular-nums text-lg sm:text-xl font-bold text-[#065F46] mt-1 block">
                      {stat.value}
                    </span>
                    <span className="text-[11px] text-slate-500 mt-0.5 block leading-snug">
                      {stat.note}
                    </span>
                  </div>
                ))}
              </div>

              {/* Monthly Yield Bar Chart */}
              <YieldChart option={currentOption} />

              {/* Carbon & Independence Summary */}
              <div className="pt-5 border-t border-slate-200 grid grid-cols-2 gap-4">
                <div className="flex items-start gap-2.5">
                  <Leaf className="w-4 h-4 text-[#10B981] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-slate-500">Balik Modal</p>
                    <p className="font-mono tabular-nums text-sm font-semibold text-slate-900 mt-0.5">
                      {currentOption.paybackYears}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#F59E0B] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-slate-500">Masa Pakai</p>
                    <p className="font-mono tabular-nums text-sm font-semibold text-slate-900 mt-0.5">
                      {currentOption.lifespanYears}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Side-by-Side Comparison Matrix */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {(['solar', 'wind'] as const).map((key) => {
              const item = RENEWABLE_OPTIONS[key];
              const isSolar = key === 'solar';
              return (
                <div
                  key={key}
                  className="bg-[#F9FAFB] rounded-2xl p-6 sm:p-8 border border-slate-200 flex flex-col justify-between space-y-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <span className="text-xs font-semibold text-slate-500">
                        {item.subtitle}
                      </span>
                      {isSolar ? (
                        <Sun className="w-5 h-5 text-[#F59E0B]" />
                      ) : (
                        <Wind className="w-5 h-5 text-[#10B981]" />
                      )}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">
                      {item.name}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-6">
                      {item.tagline}
                    </p>

                    <dl className="divide-y divide-slate-200 border-y border-slate-200 text-sm">
                      <div className="py-3 flex justify-between gap-4">
                        <dt className="text-slate-500">Produksi rata-rata</dt>
                        <dd className="font-mono tabular-nums font-semibold text-slate-900">
                          {item.stats[1].value}/hari
                        </dd>
                      </div>
                      <div className="py-3 flex justify-between gap-4">
                        <dt className="text-slate-500">Pengurangan CO₂</dt>
                        <dd className="font-mono tabular-nums font-semibold text-[#065F46]">
                          {item.co2ReductionKgPerYear.toLocaleString('id-ID')} kg/tahun
                        </dd>
                      </div>
                      <div className="py-3 flex justify-between gap-4">
                        <dt className="text-slate-500">Estimasi balik modal</dt>
                        <dd className="font-mono tabular-nums font-semibold text-slate-900">
                          {item.paybackYears}
                        </dd>
                      </div>
                      <div className="py-3 flex justify-between gap-4">
                        <dt className="text-slate-500">Usia operasional</dt>
                        <dd className="font-mono tabular-nums font-semibold text-slate-900">
                          {item.lifespanYears}
                        </dd>
                      </div>
                      <div className="py-3 flex justify-between gap-4">
                        <dt className="text-slate-500">Lokasi optimal</dt>
                        <dd className="text-right font-medium text-slate-800 max-w-[240px]">
                          {isSolar ? 'Atap rumah perkotaan & sub-urban' : 'Pesisir, dataran tinggi & hibrida'}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="pt-2">
                    <YieldChart option={item} />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
