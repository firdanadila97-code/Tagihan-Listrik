import { useEffect, useState, type FormEvent } from 'react';
import {
  X,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Package,
  Minus,
  Plus,
  ShoppingCart,
} from 'lucide-react';
import SafeImage from './SafeImage';
import { formatRupiah, type ProductItem } from '../data/ecoData';

interface ProductModalProps {
  product: ProductItem | null;
  initialMode: 'detail' | 'order';
  onClose: () => void;
}

export default function ProductModal({
  product,
  initialMode,
  onClose,
}: ProductModalProps) {
  const [mode, setMode] = useState<'detail' | 'order'>(initialMode);
  const [quantity, setQuantity] = useState<number>(1);
  const [buyerName, setBuyerName] = useState('');
  const [buyerContact, setBuyerContact] = useState('');
  const [buyerCity, setBuyerCity] = useState('');
  const [formError, setFormError] = useState('');
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  useEffect(() => {
    setMode(initialMode);
    setQuantity(1);
    setFormError('');
    setOrderSubmitted(false);
  }, [product, initialMode]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const subtotal = product.price * quantity;
  const totalDiscount = (product.originalPrice - product.price) * quantity;
  const paybackMonths = Math.max(
    1,
    Math.ceil(product.price / product.estimatedMonthlySaving)
  );

  const handleOrderSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!buyerName.trim() || !buyerContact.trim() || !buyerCity.trim()) {
      setFormError('Mohon lengkapi nama, nomor WhatsApp/email, dan kota tujuan.');
      return;
    }
    setFormError('');
    setOrderSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-slate-200">
        {/* Sticky Modal Top Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 backdrop-blur-sm border-b border-slate-200">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span className="text-[#065F46] font-semibold">{product.category}</span>
            <span aria-hidden="true">·</span>
            <span>{product.promoLabel}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela detail produk"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-[#10B981]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-7">
            {/* Left Image & Quick Payback Summary */}
            <div className="md:col-span-5 space-y-4">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                <SafeImage
                  src={product.image}
                  alt={product.name}
                  fallbackTitle={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="bg-[#F9FAFB] rounded-xl p-4 border border-slate-200 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#065F46]">
                  <Zap className="w-4 h-4 text-[#F59E0B]" />
                  <span>Estimasi Nilai Penghematan</span>
                </div>
                <div className="flex justify-between text-xs text-slate-600">
                  <span>Hemat tagihan / bulan</span>
                  <span className="font-mono tabular-nums font-semibold text-slate-900">
                    ~{formatRupiah(product.estimatedMonthlySaving)}
                  </span>
                </div>
                <div className="flex justify-between text-xs text-slate-600">
                  <span>Estimasi balik modal</span>
                  <span className="font-mono tabular-nums font-semibold text-[#065F46]">
                    ~{paybackMonths} bulan
                  </span>
                </div>
                <div className="pt-2 border-t border-slate-200 flex items-center gap-2 text-xs text-slate-600">
                  <ShieldCheck className="w-4 h-4 text-[#10B981] shrink-0" />
                  <span>{product.warranty}</span>
                </div>
              </div>
            </div>

            {/* Right Info or Direct Order Flow */}
            <div className="md:col-span-7 flex flex-col justify-between">
              <div>
                <h3
                  id="product-modal-title"
                  className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug"
                >
                  {product.name}
                </h3>

                <div className="flex items-baseline gap-3 mt-2 mb-5">
                  <span className="font-mono tabular-nums text-2xl font-bold text-[#065F46]">
                    {formatRupiah(product.price)}
                  </span>
                  <span className="font-mono tabular-nums text-sm text-slate-400 line-through">
                    {formatRupiah(product.originalPrice)}
                  </span>
                </div>

                {/* Mode Switcher Tabs inside Modal */}
                <div
                  role="tablist"
                  className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl mb-5"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'detail'}
                    onClick={() => setMode('detail')}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                      mode === 'detail'
                        ? 'bg-white text-[#065F46] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Spesifikasi &amp; Fitur
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'order'}
                    onClick={() => setMode('order')}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                      mode === 'order'
                        ? 'bg-white text-[#065F46] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Pesan Produk
                  </button>
                </div>

                {mode === 'detail' ? (
                  <div className="space-y-5">
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {product.fullDesc}
                    </p>

                    {/* Specs Table */}
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 mb-2">
                        Spesifikasi Teknis
                      </h4>
                      <dl className="divide-y divide-slate-100 border-y border-slate-200 text-xs sm:text-sm">
                        {product.specs.map((spec) => (
                          <div
                            key={spec.label}
                            className="py-2 flex justify-between gap-4"
                          >
                            <dt className="text-slate-500">{spec.label}</dt>
                            <dd className="font-medium text-slate-900 text-right">
                              {spec.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>

                    {/* Included Items */}
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 mb-2 flex items-center gap-1.5">
                        <Package className="w-3.5 h-3.5 text-[#10B981]" />
                        <span>Isi Dalam Kemasan</span>
                      </h4>
                      <ul className="space-y-1.5">
                        {product.includedInBox.map((item) => (
                          <li
                            key={item}
                            className="text-xs sm:text-sm text-slate-600 flex items-start gap-2"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#10B981] mt-0.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => setMode('order')}
                        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#065F46] hover:bg-[#054d39] rounded-xl transition-colors"
                      >
                        <ShoppingCart className="w-4 h-4" />
                        <span>Lanjut ke Pemesanan</span>
                      </button>
                    </div>
                  </div>
                ) : orderSubmitted ? (
                  <div className="bg-emerald-50 border border-[#10B981]/40 rounded-xl p-5 space-y-3">
                    <div className="flex items-center gap-2 text-[#065F46]">
                      <CheckCircle2 className="w-5 h-5 text-[#10B981]" />
                      <h4 className="text-base font-bold">
                        Permintaan Pesanan Diterima
                      </h4>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      Terima kasih, <span className="font-semibold">{buyerName}</span>. Tim
                      konsultan EcoVolt Indonesia akan menghubungi{' '}
                      <span className="font-semibold">{buyerContact}</span> untuk
                      konfirmasi pengiriman <span className="font-semibold">{quantity}x {product.name}</span> ke{' '}
                      <span className="font-semibold">{buyerCity}</span>.
                    </p>
                    <p className="font-mono tabular-nums text-sm font-semibold text-[#065F46]">
                      Total Estimasi: {formatRupiah(subtotal)}
                    </p>
                    <button
                      type="button"
                      onClick={onClose}
                      className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#065F46] hover:bg-[#054d39] rounded-lg transition-colors"
                    >
                      Kembali ke Katalog
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleOrderSubmit} className="space-y-4">
                    {/* Quantity Selector */}
                    <div className="flex items-center justify-between p-3.5 bg-[#F9FAFB] rounded-xl border border-slate-200">
                      <div>
                        <span className="text-xs font-semibold text-slate-700 block">
                          Jumlah Unit
                        </span>
                        <span className="text-[11px] text-[#065F46] font-medium">
                          Anda hemat {formatRupiah(totalDiscount)} dari harga normal
                        </span>
                      </div>
                      <div className="inline-flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                          aria-label="Kurangi jumlah"
                          className="w-8 h-8 rounded-lg bg-white border border-slate-300 flex items-center justify-center text-slate-700 hover:bg-slate-100"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-mono tabular-nums text-sm font-bold w-6 text-center">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                          aria-label="Tambah jumlah"
                          className="w-8 h-8 rounded-lg bg-white border border-slate-300 flex items-center justify-center text-slate-700 hover:bg-slate-100"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label
                          htmlFor="order-name"
                          className="block text-xs font-semibold text-slate-700 mb-1"
                        >
                          Nama Lengkap
                        </label>
                        <input
                          id="order-name"
                          type="text"
                          value={buyerName}
                          onChange={(e) => setBuyerName(e.target.value)}
                          placeholder="Contoh: Budi Santoso"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/20"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label
                            htmlFor="order-contact"
                            className="block text-xs font-semibold text-slate-700 mb-1"
                          >
                            WhatsApp atau Email
                          </label>
                          <input
                            id="order-contact"
                            type="text"
                            value={buyerContact}
                            onChange={(e) => setBuyerContact(e.target.value)}
                            placeholder="0812xxxx / email@anda.id"
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/20"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="order-city"
                            className="block text-xs font-semibold text-slate-700 mb-1"
                          >
                            Kota Pengiriman
                          </label>
                          <input
                            id="order-city"
                            type="text"
                            value={buyerCity}
                            onChange={(e) => setBuyerCity(e.target.value)}
                            placeholder="Contoh: Jakarta Selatan"
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/20"
                          />
                        </div>
                      </div>
                    </div>

                    {formError && (
                      <p className="text-xs font-medium text-red-600" role="alert">
                        {formError}
                      </p>
                    )}

                    <div className="pt-2 border-t border-slate-200 flex items-center justify-between gap-4">
                      <div>
                        <span className="text-xs text-slate-500 block">
                          Total Pembayaran
                        </span>
                        <span className="font-mono tabular-nums text-lg font-bold text-slate-900">
                          {formatRupiah(subtotal)}
                        </span>
                      </div>
                      <button
                        type="submit"
                        className="px-6 py-3 text-sm font-semibold text-white bg-[#065F46] hover:bg-[#054d39] rounded-xl transition-colors whitespace-nowrap shrink-0"
                      >
                        Konfirmasi Pesanan
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
