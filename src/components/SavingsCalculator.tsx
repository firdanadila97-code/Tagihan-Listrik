import { useState } from 'react';
import {
  Lightbulb,
  Cpu,
  Sun,
  ArrowDownRight,
  TreePine,
  CloudOff,
  Check,
} from 'lucide-react';
import { formatRupiah } from '../data/ecoData';

interface PowerTier {
  id: string;
  label: string;
  tariffPerKwh: number;
}

const POWER_TIERS: PowerTier[] = [
  { id: '1300', label: '1.300 VA', tariffPerKwh: 1445 },
  { id: '2200', label: '2.200 VA', tariffPerKwh: 1445 },
  { id: '3500', label: '3.500 VA+', tariffPerKwh: 1700 },
];

const QUICK_BILLS = [500000, 1200000, 2500000, 4000000];

export default function SavingsCalculator() {
  const [monthlyBill, setMonthlyBill] = useState<number>(1500000);
  const [powerTierId, setPowerTierId] = useState<string>('2200');
  const [useLed, setUseLed] = useState<boolean>(true);
  const [useSmartHome, setUseSmartHome] = useState<boolean>(true);
  const [useSolar, setUseSolar] = useState<boolean>(true);

  const selectedTier =
    POWER_TIERS.find((t) => t.id === powerTierId) ?? POWER_TIERS[1];

  // Realistic non-overlapping household energy savings shares
  const ledSaving = useLed ? monthlyBill * 0.12 : 0;
  const smartHomeSaving = useSmartHome ? monthlyBill * 0.14 : 0;
  const solarSaving = useSolar ? monthlyBill * 0.34 : 0;

  const totalMonthlySaving = ledSaving + smartHomeSaving + solarSaving;
  const totalYearlySaving = totalMonthlySaving * 12;
  const projectedNewBill = Math.max(0, monthlyBill - totalMonthlySaving);
  const savingPercent =
    monthlyBill > 0 ? Math.round((totalMonthlySaving / monthlyBill) * 100) : 0;

  // Environmental metrics: Indonesian grid emission factor ~0.82 kg CO2 / kWh
  const savedKwhPerYear = (totalYearlySaving / selectedTier.tariffPerKwh);
  const co2SavedKgPerYear = Math.round(savedKwhPerYear * 0.82);
  const equivalentTrees = Math.max(0, Math.round(co2SavedKgPerYear / 22));

  const handleBillInputChange = (raw: string) => {
    const digitsOnly = raw.replace(/\D/g, '');
    if (!digitsOnly) {
      setMonthlyBill(0);
      return;
    }
    const parsed = Math.min(15000000, Number(digitsOnly));
    setMonthlyBill(parsed);
  };

  const upgrades = [
    {
      id: 'led',
      active: useLed,
      toggle: () => setUseLed((v) => !v),
      title: 'Beralih ke Lampu LED Efisiensi Tinggi',
      detail: 'Mengurangi konsumsi pencahayaan hingga 80% (~12% total tagihan)',
      amount: ledSaving,
      icon: Lightbulb,
    },
    {
      id: 'smart',
      active: useSmartHome,
      toggle: () => setUseSmartHome((v) => !v),
      title: 'Perangkat Smart Home & Smart Plug',
      detail: 'Menghapus beban standby dan otomasi suhu AC (~14% total tagihan)',
      amount: smartHomeSaving,
      icon: Cpu,
    },
    {
      id: 'solar',
      active: useSolar,
      toggle: () => setUseSolar((v) => !v),
      title: 'Panel Surya Atap / Starter Kit',
      detail: 'Menyuplai kebutuhan listrik siang hari langsung dari surya (~34% tagihan)',
      amount: solarSaving,
      icon: Sun,
    },
  ];

  return (
    <section id="kalkulator" className="py-16 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-semibold text-[#10B981] mb-2">
            Simulasi Penghematan Real-Time
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900">
            Kalkulator Estimasi Penghematan Listrik Anda
          </h2>
          <p className="text-base text-slate-600 mt-3 leading-relaxed">
            Geser atau masukkan rata-rata tagihan listrik bulanan Anda saat ini untuk
            melihat simulasi penghematan Rupiah serta penurunan emisi karbon per tahun.
          </p>
        </div>

        {/* 2-Column Interactive Calculator Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Controls Card */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 flex flex-col justify-between space-y-8">
            {/* Monthly Bill Input & Slider */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <label
                  htmlFor="monthly-bill-input"
                  className="text-sm font-semibold text-slate-900"
                >
                  Tagihan Listrik Bulanan Saat Ini
                </label>

                <div className="relative flex items-center">
                  <span className="absolute left-3.5 text-sm font-semibold text-slate-500">
                    Rp
                  </span>
                  <input
                    id="monthly-bill-input"
                    type="text"
                    inputMode="numeric"
                    value={monthlyBill.toLocaleString('id-ID')}
                    onChange={(e) => handleBillInputChange(e.target.value)}
                    aria-label="Masukkan tagihan listrik bulanan dalam Rupiah"
                    className="w-44 pl-10 pr-3.5 py-2 text-right font-mono tabular-nums text-base font-semibold text-[#065F46] bg-[#F9FAFB] border border-slate-300 rounded-xl focus:outline-none focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/20"
                  />
                </div>
              </div>

              <input
                type="range"
                min={200000}
                max={10000000}
                step={50000}
                value={Math.min(10000000, Math.max(200000, monthlyBill))}
                onChange={(e) => setMonthlyBill(Number(e.target.value))}
                aria-label="Slider tagihan listrik bulanan"
                className="w-full ecovolt-slider"
              />

              <div className="flex items-center justify-between text-xs font-mono tabular-nums text-slate-500 mt-2">
                <span>Rp 200 rb</span>
                <span>Rp 5 jt</span>
                <span>Rp 10 jt</span>
              </div>

              {/* Quick Preset Buttons */}
              <div className="flex flex-wrap items-center gap-2 mt-4">
                <span className="text-xs text-slate-500 mr-1">Contoh tagihan:</span>
                {QUICK_BILLS.map((preset) => {
                  const isSelected = monthlyBill === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setMonthlyBill(preset)}
                      className={`px-3 py-1.5 text-xs font-mono tabular-nums font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                        isSelected
                          ? 'bg-[#065F46] text-white border-[#065F46]'
                          : 'bg-[#F9FAFB] text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {formatRupiah(preset)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Power Capacity (VA) Selector */}
            <div className="pt-6 border-t border-slate-100">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-sm font-semibold text-slate-900 block">
                    Golongan Daya Rumah (PLN)
                  </span>
                  <span className="text-xs text-slate-500">
                    Digunakan untuk mengestimasi penghematan kWh &amp; emisi karbon
                  </span>
                </div>

                <div
                  role="radiogroup"
                  aria-label="Golongan daya listrik rumah"
                  className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl self-start sm:self-auto"
                >
                  {POWER_TIERS.map((tier) => {
                    const active = powerTierId === tier.id;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setPowerTierId(tier.id)}
                        className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-white text-[#065F46] shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {tier.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Interactive Solution Toggles */}
            <div className="pt-6 border-t border-slate-100">
              <span className="text-sm font-semibold text-slate-900 block mb-3.5">
                Pilih Kombinasi Solusi Hemat Energi
              </span>
              <div className="space-y-3">
                {upgrades.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.toggle}
                      aria-pressed={item.active}
                      className={`w-full text-left p-4 rounded-xl border transition-all duration-150 flex items-center justify-between gap-4 focus-visible:outline-2 focus-visible:outline-[#10B981] ${
                        item.active
                          ? 'bg-emerald-50/50 border-[#10B981]'
                          : 'bg-[#F9FAFB] border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-start gap-3.5 min-w-0">
                        <div
                          className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                            item.active
                              ? 'bg-[#065F46] text-white'
                              : 'bg-slate-200/70 text-slate-600'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-900">
                            {item.title}
                          </p>
                          <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                            {item.detail}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span
                          className={`hidden sm:inline font-mono tabular-nums text-xs font-semibold ${
                            item.active ? 'text-[#065F46]' : 'text-slate-400'
                          }`}
                        >
                          {item.active ? `-${formatRupiah(item.amount)}` : 'Nonaktif'}
                        </span>
                        <span
                          className={`w-6 h-6 rounded-md flex items-center justify-center border transition-colors ${
                            item.active
                              ? 'bg-[#10B981] border-[#10B981] text-white'
                              : 'bg-white border-slate-300 text-transparent'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Live Output Results Card (Forest Green Deep Surface) */}
          <div className="lg:col-span-5 bg-[#065F46] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-md">
            <div>
              <p className="text-xs font-semibold text-emerald-200 tracking-wide mb-2">
                Hasil Simulasi Penghematan Anda
              </p>

              {/* Yearly Big Figure */}
              <div className="pb-6 border-b border-white/15">
                <span className="text-xs text-emerald-100/90 block">
                  Estimasi Hemat per Tahun
                </span>
                <p className="font-mono tabular-nums text-3xl sm:text-4xl font-bold text-[#F59E0B] tracking-tight mt-1">
                  {formatRupiah(totalYearlySaving)}
                </p>
                <div className="flex items-center justify-between gap-4 mt-4 pt-4 border-t border-white/10">
                  <div>
                    <span className="text-xs text-emerald-100/80 block">
                      Hemat per Bulan
                    </span>
                    <span className="font-mono tabular-nums text-lg font-semibold text-white">
                      {formatRupiah(totalMonthlySaving)}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-emerald-100/80 block">
                      Penurunan Tagihan
                    </span>
                    <span className="font-mono tabular-nums text-lg font-semibold text-emerald-300">
                      -{savingPercent}%
                    </span>
                  </div>
                </div>
              </div>

              {/* Before vs After Comparison Bar */}
              <div className="py-6 border-b border-white/15 space-y-4">
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-emerald-100/85">Tagihan Awal / Bulan</span>
                    <span className="font-mono tabular-nums font-medium text-white">
                      {formatRupiah(monthlyBill)}
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-white/15 rounded-full overflow-hidden">
                    <div className="h-full w-full bg-white/40 rounded-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-emerald-100 font-medium">
                      Estimasi Tagihan Baru / Bulan
                    </span>
                    <span className="font-mono tabular-nums font-semibold text-emerald-300">
                      {formatRupiah(projectedNewBill)}
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-white/15 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#10B981] rounded-full transition-all duration-300"
                      style={{
                        width: `${
                          monthlyBill > 0
                            ? Math.max(4, Math.round((projectedNewBill / monthlyBill) * 100))
                            : 0
                        }%`,
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Environmental Impact */}
              <div className="py-6 grid grid-cols-2 gap-4">
                <div className="bg-white/8 rounded-xl p-4">
                  <CloudOff className="w-4 h-4 text-emerald-300 mb-2" />
                  <p className="font-mono tabular-nums text-lg font-bold text-white">
                    {co2SavedKgPerYear.toLocaleString('id-ID')} kg
                  </p>
                  <p className="text-xs text-emerald-100/85 mt-0.5">
                    CO₂ dikurangi / tahun
                  </p>
                </div>

                <div className="bg-white/8 rounded-xl p-4">
                  <TreePine className="w-4 h-4 text-[#F59E0B] mb-2" />
                  <p className="font-mono tabular-nums text-lg font-bold text-white">
                    {equivalentTrees.toLocaleString('id-ID')} pohon
                  </p>
                  <p className="text-xs text-emerald-100/85 mt-0.5">
                    Setara serapan karbon
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom CTA inside Calculator */}
            <div className="pt-2">
              <a
                href="#produk"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#065F46] bg-[#F59E0B] hover:bg-amber-400 rounded-xl transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Lihat Produk Pendukung Hemat Ini</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>
              <p className="text-[11px] text-emerald-100/75 text-center mt-3 leading-relaxed">
                Estimasi mengacu pada tarif PLN non-subsidi ({formatRupiah(selectedTier.tariffPerKwh)}/kWh) dan pola konsumsi rata-rata rumah tangga Indonesia.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
