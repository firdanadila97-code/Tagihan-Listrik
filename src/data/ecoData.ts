export interface EnergyTip {
  id: string;
  number: string;
  category: 'Pendingin' | 'Pencahayaan' | 'Perangkat';
  title: string;
  description: string;
  actionStep: string;
  savingRange: string;
  savingPercentValue: number;
  iconName: 'thermometer' | 'plug' | 'sun' | 'award' | 'lightbulb' | 'timer';
}

export interface RenewableOption {
  id: 'solar' | 'wind';
  name: string;
  subtitle: string;
  tagline: string;
  idealFor: string;
  howItWorks: {
    step: string;
    title: string;
    detail: string;
  }[];
  benefits: {
    title: string;
    detail: string;
  }[];
  stats: {
    label: string;
    value: string;
    note: string;
  }[];
  monthlyYield: {
    month: string;
    kwh: number;
  }[];
  paybackYears: string;
  co2ReductionKgPerYear: number;
  lifespanYears: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  promoLabel: string;
  energyHighlight: string;
  shortDesc: string;
  fullDesc: string;
  price: number;
  originalPrice: number;
  estimatedMonthlySaving: number;
  image: string;
  specs: { label: string; value: string }[];
  includedInBox: string[];
  warranty: string;
}

export const HERO_IMAGE_PATH = '/src/assets/images/hero_solar_smart_home_1796116275277.jpg';

export const HERO_PROOF_STATS = [
  {
    value: 'Hingga 42%',
    label: 'Potensi penghematan tagihan',
    context: 'Kombinasi LED, smart home & surya',
  },
  {
    value: '4,8 kWh/m²',
    label: 'Iradiasi surya harian',
    context: 'Rata-rata wilayah tropis Indonesia',
  },
  {
    value: '1,2 Ton CO₂',
    label: 'Emisi karbon ditekan',
    context: 'Per tahun dari PLTS atap 1,5 kWp',
  },
  {
    value: '3,5 – 5 Thn',
    label: 'Estimasi balik modal',
    context: 'Dengan usia pakai panel hingga 25 tahun',
  },
];

export const ENERGY_TIPS: EnergyTip[] = [
  {
    id: 'ac-25',
    number: '01',
    category: 'Pendingin',
    title: 'Atur Suhu AC Ideal di 25°C',
    description:
      'Setiap penurunan suhu 1°C di bawah 24°C memaksa kompresor AC bekerja lebih berat hingga 6% lebih boros listrik. Suhu 25°C tetap sejuk dan nyaman untuk iklim tropis.',
    actionStep: 'Aktifkan mode Eco atau timer mati otomatis 2 jam sebelum bangun tidur.',
    savingRange: '12% – 18%',
    savingPercentValue: 15,
    iconName: 'thermometer',
  },
  {
    id: 'unplug-standby',
    number: '02',
    category: 'Perangkat',
    title: 'Cabut Perangkat dalam Mode Standby',
    description:
      'Televisi, konsol gim, dispenser, dan pengisi daya yang tetap tertancap terus menyedot daya diam-diam (vampire power) selama 24 jam penuh.',
    actionStep: 'Gunakan stop kontak dengan sakelar individu atau Smart Wi-Fi Plug terjadwal.',
    savingRange: '8% – 12%',
    savingPercentValue: 10,
    iconName: 'plug',
  },
  {
    id: 'natural-light',
    number: '03',
    category: 'Pencahayaan',
    title: 'Maksimalkan Pencahayaan Alami',
    description:
      'Membuka tirai di pagi hingga sore hari mengurangi kebutuhan menyalakan lampu ruang keluarga dan ruang kerja hingga 8 jam per hari secara gratis.',
    actionStep: 'Gunakan cat dinding warna terang dan posisikan meja kerja dekat jendela.',
    savingRange: '7% – 10%',
    savingPercentValue: 8,
    iconName: 'sun',
  },
  {
    id: 'energy-label',
    number: '04',
    category: 'Perangkat',
    title: 'Pilih Elektronik Berlabel Hemat Energi',
    description:
      'Kulkas, mesin cuci, dan AC dengan teknologi inverter serta Label Tanda Hemat Energi (LTHE) bintang 4–5 mengonsumsi daya jauh lebih stabil dan rendah.',
    actionStep: 'Prioritaskan perangkat inverter saat mengganti elektronik berusia di atas 7 tahun.',
    savingRange: '15% – 25%',
    savingPercentValue: 18,
    iconName: 'award',
  },
  {
    id: 'switch-led',
    number: '05',
    category: 'Pencahayaan',
    title: 'Ganti Seluruh Lampu ke Teknologi LED',
    description:
      'Lampu LED modern menghasilkan tingkat kecerahan setara lampu pijar 60W hanya dengan daya 8–9W, serta memiliki masa pakai hingga 25.000 jam.',
    actionStep: 'Mulai dari ruangan yang paling sering menyala seperti ruang tamu dan dapur.',
    savingRange: '10% – 15%',
    savingPercentValue: 12,
    iconName: 'lightbulb',
  },
  {
    id: 'smart-schedule',
    number: '06',
    category: 'Pendingin',
    title: 'Jadwalkan Pompa Air & Pemanas Air',
    description:
      'Pompa air yang sering menyala-mati singkat serta water heater yang terus memanaskan tangki menyumbang lonjakan beban puncak yang tidak disadari.',
    actionStep: 'Nyalakan water heater 15 menit sebelum mandi dan pastikan tandon air punya pelampung otomatis.',
    savingRange: '6% – 11%',
    savingPercentValue: 8,
    iconName: 'timer',
  },
];

export const RENEWABLE_OPTIONS: Record<'solar' | 'wind', RenewableOption> = {
  solar: {
    id: 'solar',
    name: 'Energi Surya (Panel Surya Atap)',
    subtitle: 'Fotovoltaik Monokristalin Skala Residensial',
    tagline:
      'Memanfaatkan cahaya matahari melimpah sepanjang tahun di Indonesia untuk menghasilkan listrik bersih langsung dari atap rumah Anda.',
    idealFor: 'Rumah perkotaan, perumahan padat, dan atap dengan paparan matahari minimal 4 jam/hari.',
    howItWorks: [
      {
        step: '01',
        title: 'Penangkapan Foton Matahari',
        detail:
          'Sel silikon monokristalin pada panel atap menyerap radiasi matahari dan mengubahnya menjadi arus listrik searah (DC) tanpa komponen bergerak.',
      },
      {
        step: '02',
        title: 'Konversi Cerdas via Inverter',
        detail:
          'Micro-inverter atau hybrid inverter mengubah arus DC menjadi arus bolak-balik (AC 220V) yang sinkron langsung dengan instalasi listrik rumah.',
      },
      {
        step: '03',
        title: 'Distribusi & Penyimpanan Daya',
        detail:
          'Listrik digunakan langsung oleh AC, kulkas, dan lampu di siang hari; kelebihan daya dapat disimpan pada baterai lithium untuk malam hari.',
      },
    ],
    benefits: [
      {
        title: 'Hemat Tagihan Siang Hari Hingga 45%',
        detail: 'Beban puncak seperti AC dan kulkas di siang hari disuplai langsung oleh energi matahari.',
      },
      {
        title: 'Pengurangan Jejak Karbon Nyata',
        detail: 'Sistem 1,5 kWp mencegah emisi sekitar 1.450 kg CO₂ per tahun—setara menanam 65 pohon dewasa.',
      },
      {
        title: 'Minim Perawatan & Tanpa Suara',
        detail: 'Tanpa bagian mekanis yang berputar; cukup pembersihan debu permukaan kaca 2–3 kali setahun.',
      },
    ],
    stats: [
      { label: 'Efisiensi Panel', value: '21,8%', note: 'Sel Monokristalin PERC' },
      { label: 'Produksi Rata-rata', value: '4,2 kWh', note: 'Per kWp setiap hari' },
      { label: 'Usia Operasional', value: '25 Tahun', note: 'Garansi output >80%' },
    ],
    monthlyYield: [
      { month: 'Jan', kwh: 155 },
      { month: 'Mar', kwh: 178 },
      { month: 'Mei', kwh: 192 },
      { month: 'Jul', kwh: 204 },
      { month: 'Sep', kwh: 210 },
      { month: 'Nov', kwh: 172 },
    ],
    paybackYears: '3,8 – 5 Tahun',
    co2ReductionKgPerYear: 1450,
    lifespanYears: '25 Tahun',
  },
  wind: {
    id: 'wind',
    name: 'Energi Angin (Turbin Angin Mikro)',
    subtitle: 'Turbin Vertikal / Horizontal Skala 400W – 1.500W',
    tagline:
      'Mengubah hembusan angin pesisir, dataran tinggi, dan area terbuka menjadi suplai listrik kontinu siang maupun malam hari.',
    idealFor: 'Hunian pesisir pantai, vila perbukitan, lahan pertanian, dan sistem hibrida bersama panel surya.',
    howItWorks: [
      {
        step: '01',
        title: 'Penangkapan Energi Kinetik Angin',
        detail:
          'Bilah aerodinamis ringan mulai berputar bahkan pada kecepatan angin rendah mulai dari 2,5 m/detik (cut-in speed).',
      },
      {
        step: '02',
        title: 'Generator Magnet Permanen',
        detail:
          'Putaran rotor menggerakkan generator brushless 3-fase yang menghasilkan arus listrik stabil tanpa gesekan sikat karbon.',
      },
      {
        step: '03',
        title: 'Regulasi MPPT & Pengisian Baterai',
        detail:
          'Controller khusus menstabilkan tegangan saat angin kencang, melindungi sistem dengan rem elektromagnetik, dan mengisi baterai rumah.',
      },
    ],
    benefits: [
      {
        title: 'Bekerja 24 Jam Termasuk Malam Hari',
        detail: 'Tidak bergantung pada sinar matahari; ideal melengkapi panel surya saat musim hujan atau malam berangin.',
      },
      {
        title: 'Kemandirian Energi Wilayah Terpencil',
        detail: 'Solusi tangguh bagi rumah kebun, pesisir, atau pulau kecil dengan akses jaringan listrik terbatas.',
      },
      {
        title: 'Desain Vertikal Ramah Lingkungan',
        detail: 'Turbin sumbu vertikal generasi baru beroperasi senyap (<38 dB) dan aman bagi burung sekitar.',
      },
    ],
    stats: [
      { label: 'Kecepatan Awal', value: '2,5 m/s', note: 'Mulai menghasilkan daya' },
      { label: 'Produksi Rata-rata', value: '2,8 kWh', note: 'Di zona angin ≥4,5 m/s' },
      { label: 'Tingkat Kebisingan', value: '< 38 dB', note: 'Setara ruang perpustakaan' },
    ],
    monthlyYield: [
      { month: 'Jan', kwh: 128 },
      { month: 'Mar', kwh: 105 },
      { month: 'Mei', kwh: 118 },
      { month: 'Jul', kwh: 146 },
      { month: 'Sep', kwh: 138 },
      { month: 'Nov', kwh: 122 },
    ],
    paybackYears: '4,5 – 6,5 Tahun',
    co2ReductionKgPerYear: 980,
    lifespanYears: '15 – 20 Tahun',
  },
};

export const PRODUCTS: ProductItem[] = [
  {
    id: 'smart-led-bulb',
    name: 'Smart LED Bulb EcoGlow 9W',
    category: 'Pencahayaan Pintar',
    promoLabel: 'Diskon 20% · Hemat Daya 85%',
    energyHighlight: '9W setara lampu pijar 60W · Umur 25.000 jam',
    shortDesc:
      'Lampu LED pintar yang dapat diredupkan otomatis mengikuti cahaya alami ruangan dan dijadwalkan langsung dari ponsel.',
    fullDesc:
      'EcoGlow 9W memadukan chip LED efisiensi tinggi 105 lumen/watt dengan kontrol jadwal Wi-Fi tanpa hub tambahan. Anda dapat mengatur jadwal mati otomatis saat siang hari, memilih suhu warna hangat hingga putih netral (2700K–6500K), dan memantau estimasi pemakaian daya langsung di aplikasi.',
    price: 89000,
    originalPrice: 112000,
    estimatedMonthlySaving: 28000,
    image: '/src/assets/images/product_smart_led_1796116275375.jpg',
    specs: [
      { label: 'Konsumsi Daya', value: '9 Watt (Setara 60W Pijar)' },
      { label: 'Fluks Cahaya', value: '950 Lumen · CRI >90' },
      { label: 'Suhu Warna', value: '2700K – 6500K Tunable White' },
      { label: 'Konektivitas', value: 'Wi-Fi 2,4 GHz & Matter Ready' },
      { label: 'Fitting & Usia Pakai', value: 'E27 Standar · 25.000 Jam' },
    ],
    includedInBox: [
      '1x Smart LED Bulb EcoGlow 9W',
      'Panduan pengaturan jadwal hemat energi',
      'Kartu garansi resmi 2 tahun',
    ],
    warranty: 'Garansi Resmi 2 Tahun Ganti Baru',
  },
  {
    id: 'smart-wifi-plug',
    name: 'Smart Wi-Fi Plug VoltGuard',
    category: 'Kontrol Daya & Monitor',
    promoLabel: 'Diskon 15% · Bebas Standby Power',
    energyHighlight: 'Monitor watt real-time · Auto-cutoff beban siaga',
    shortDesc:
      'Stop kontak pintar dengan pemantau konsumsi kWh real-time untuk memutus daya perangkat standby secara otomatis.',
    fullDesc:
      'VoltGuard membasmi pemborosan listrik diam-diam dari TV, dispenser air, komputer, hingga pengisi daya. Dilengkapi sensor energi akurat, fitur pemutus daya otomatis saat daya turun ke mode siaga, serta pelindung lonjakan tegangan (surge protection) demi keamanan perangkat elektronik Anda.',
    price: 169000,
    originalPrice: 199000,
    estimatedMonthlySaving: 65000,
    image: '/src/assets/images/product_smart_plug_1796116277827.jpg',
    specs: [
      { label: 'Beban Maksimal', value: '16A / 3.500 Watt (220–240V)' },
      { label: 'Sensor Energi', value: 'Real-time Watt, Volt, Ampere & kWh' },
      { label: 'Fitur Proteksi', value: 'Overload Cutoff & Tahan Api V-0' },
      { label: 'Konektivitas', value: 'Wi-Fi 2,4 GHz + Bluetooth Pairing' },
      { label: 'Kompatibilitas', value: 'Google Home, Alexa & Apple Shortcuts' },
    ],
    includedInBox: [
      '1x Smart Wi-Fi Plug VoltGuard 16A',
      'Adaptor kompatibilitas soket Indonesia (Type F)',
      'Panduan cepat & kartu garansi 2 tahun',
    ],
    warranty: 'Garansi Resmi 2 Tahun',
  },
  {
    id: 'solar-panel-kit',
    name: 'Solar Panel Starter Kit 300Wp',
    category: 'Energi Terbarukan',
    promoLabel: 'Hemat Rp 650 rb · Plug & Play',
    energyHighlight: 'Produksi ~1,3 kWh/hari · Efisiensi sel 21,8%',
    shortDesc:
      'Paket awal panel surya monokristalin lengkap dengan micro-inverter ringkas untuk balkon, kanopi, atau atap rumah.',
    fullDesc:
      'Dirancang khusus bagi rumah tangga Indonesia yang ingin mulai memproduksi listrik bersih tanpa renovasi atap besar. Dilengkapi panel monokristalin full-black tahan cuaca tropis IP68, rangka penyangga aluminium anti-karat, dan micro-inverter pintar dengan pemantauan produksi daya harian.',
    price: 4850000,
    originalPrice: 5500000,
    estimatedMonthlySaving: 195000,
    image: '/src/assets/images/product_solar_kit_1796116278448.jpg',
    specs: [
      { label: 'Kapasitas Panel', value: '300 Wp Monokristalin PERC' },
      { label: 'Estimasi Produksi', value: '38 – 45 kWh / Bulan' },
      { label: 'Micro-Inverter', value: '300W Pure Sine Wave · Efisiensi 96,5%' },
      { label: 'Ketahanan Cuaca', value: 'Sertifikasi IP68 & Kaca Tempered' },
      { label: 'Dimensi & Bobot', value: '164 × 99 × 3,5 cm · 17,5 kg' },
    ],
    includedInBox: [
      '1x Panel Surya Monokristalin 300Wp Full-Black',
      '1x Micro-Inverter Pintar 300W Wi-Fi',
      'Kabel solar tahan UV 5 meter + konektor MC4',
      'Bracket dudukan aluminium adjustable',
    ],
    warranty: 'Garansi Produk 10 Tahun · Output 25 Tahun',
  },
  {
    id: 'smart-thermostat',
    name: 'Smart Thermostat AirSense Pro',
    category: 'Kendali Iklim Pintar',
    promoLabel: 'Diskon 18% · Hemat AC 28%',
    energyHighlight: 'Adaptasi suhu otomatis · Sensor kehadiran ruangan',
    shortDesc:
      'Pengendali suhu AC pintar yang menjaga kenyamanan ruang di 24–25°C dan mematikan AC otomatis saat ruangan kosong.',
    fullDesc:
      'AirSense Pro mempelajari kebiasaan pendinginan keluarga Anda dan menyesuaikan suhu berdasarkan kelembapan tropis secara real-time. Kompatibel dengan 98% merek AC split di Indonesia melalui pemancar inframerah multi-arah serta dilengkapi sensor kehadiran agar AC tidak pernah menyala percuma.',
    price: 1190000,
    originalPrice: 1450000,
    estimatedMonthlySaving: 185000,
    image: '/src/assets/images/product_smart_thermostat_1796116278416.jpg',
    specs: [
      { label: 'Kompatibilitas AC', value: 'Semua AC Split & Inverter (IR + Wi-Fi)' },
      { label: 'Sensor Terintegrasi', value: 'Suhu, Kelembapan & Kehadiran (PIR)' },
      { label: 'Layar', value: 'OLED Kaca Safir Anti-Silau 2,1 Inci' },
      { label: 'Mode Pintar', value: 'Eco Sleep Curve & Geofencing Rumah' },
      { label: 'Daya Perangkat', value: 'USB-C 5V atau Baterai Cadangan' },
    ],
    includedInBox: [
      '1x Unit Smart Thermostat AirSense Pro',
      'Dudukan dinding magnetik & meja',
      'Kabel daya USB-C 2 meter + adaptor',
      'Buku panduan & kartu garansi 2 tahun',
    ],
    warranty: 'Garansi Resmi 2 Tahun',
  },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}
