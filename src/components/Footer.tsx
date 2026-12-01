import { useState, type FormEvent } from 'react';
import { Zap, CheckCircle2, Mail } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmed)) {
      setError('Masukkan alamat email yang valid (contoh: nama@domain.id).');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#065F46] text-emerald-50">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-white/15">
          {/* Brand & Mission */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#beranda"
              className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white/15">
                <Zap className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" />
              </span>
              <span>EcoVolt Indonesia</span>
            </a>

            <p className="text-sm text-emerald-100/85 leading-relaxed max-w-md">
              Misi kami adalah mempercepat transisi energi bersih di tingkat rumah
              tangga Indonesia—membantu setiap keluarga menghemat tagihan listrik
              bulanan sekaligus menurunkan emisi karbon secara nyata.
            </p>

            <p className="text-xs text-emerald-200/80">
              Jakarta Selatan, Indonesia · halo@ecovolt.id
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-bold text-white mb-4">Tautan Cepat</h3>
            <ul className="space-y-2.5 text-sm text-emerald-100/85">
              <li>
                <a href="#beranda" className="hover:text-white transition-colors">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#tips-hemat" className="hover:text-white transition-colors">
                  Tips Hemat Listrik
                </a>
              </li>
              <li>
                <a
                  href="#energi-terbarukan"
                  className="hover:text-white transition-colors"
                >
                  Energi Terbarukan
                </a>
              </li>
              <li>
                <a href="#kalkulator" className="hover:text-white transition-colors">
                  Kalkulator Penghematan
                </a>
              </li>
              <li>
                <a href="#produk" className="hover:text-white transition-colors">
                  Katalog Produk Hijau
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter Form */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-bold text-white mb-2">
              Newsletter Tips Hijau Mingguan
            </h3>
            <p className="text-xs sm:text-sm text-emerald-100/80 leading-relaxed mb-4">
              Dapatkan panduan efisiensi listrik, berita energi surya Indonesia, dan
              promo perangkat hemat daya langsung di kotak masuk Anda.
            </p>

            {subscribed ? (
              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white/10 border border-emerald-300/30">
                <CheckCircle2 className="w-5 h-5 text-[#F59E0B] shrink-0 mt-0.5" />
                <div className="text-xs text-white leading-relaxed">
                  <p className="font-semibold">Berhasil berlangganan!</p>
                  <p className="text-emerald-100/85 mt-0.5">
                    Edisi tips hemat energi minggu ini akan segera dikirim ke email Anda.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="space-y-2.5">
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-1">
                    <Mail className="w-4 h-4 text-emerald-200/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="Masukkan email Anda"
                      aria-label="Alamat email untuk berlangganan newsletter"
                      className="w-full pl-10 pr-3.5 py-2.5 text-sm text-white placeholder:text-emerald-200/65 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:border-[#F59E0B] focus:bg-white/15"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-sm font-semibold text-[#065F46] bg-[#F59E0B] hover:bg-amber-400 rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Langganan
                  </button>
                </div>
                {error && (
                  <p className="text-xs text-amber-200" role="alert">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-200/75">
          <p>© {new Date().getFullYear()} EcoVolt Indonesia. Seluruh hak cipta dilindungi.</p>
          <p>Dirancang untuk masa depan rumah tangga Indonesia yang rendah karbon.</p>
        </div>
      </div>
    </footer>
  );
}
