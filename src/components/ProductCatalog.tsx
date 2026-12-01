import { ArrowUpRight, ShoppingCart } from 'lucide-react';
import SafeImage from './SafeImage';
import { PRODUCTS, formatRupiah, type ProductItem } from '../data/ecoData';

interface ProductCatalogProps {
  onOpenProduct: (product: ProductItem, initialMode: 'detail' | 'order') => void;
}

export default function ProductCatalog({ onOpenProduct }: ProductCatalogProps) {
  return (
    <section
      id="produk"
      className="py-16 lg:py-24 bg-white border-t border-slate-200"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#10B981] mb-2">
              Katalog Perangkat Green Tech
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900">
              Produk Pilihan untuk Rumah Lebih Hemat Energi
            </h2>
            <p className="text-base text-slate-600 mt-3 leading-relaxed">
              Perangkat terkurasi dengan pemasangan praktis untuk langsung memangkas
              pemborosan listrik di rumah Anda. Klik produk untuk melihat spesifikasi
              lengkap dan estimasi balik modalnya.
            </p>
          </div>
          <p className="text-xs font-medium text-slate-500">
            Garansi resmi Indonesia · Pengiriman seluruh nusantara
          </p>
        </div>

        {/* 4 Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCTS.map((product) => {
            const discountPercent = Math.round(
              ((product.originalPrice - product.price) / product.originalPrice) * 100
            );
            return (
              <article
                key={product.id}
                className="group flex flex-col justify-between bg-[#F9FAFB] rounded-2xl border border-slate-200 overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:border-[#10B981]/60 hover:shadow-md"
              >
                <div>
                  {/* 4:3 Product Photo */}
                  <button
                    type="button"
                    onClick={() => onOpenProduct(product, 'detail')}
                    className="relative block w-full aspect-[4/3] overflow-hidden bg-slate-100 text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#10B981]"
                    aria-label={`Lihat detail ${product.name}`}
                  >
                    <SafeImage
                      src={product.image}
                      alt={product.name}
                      fallbackTitle={product.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                    {/* Subtle Discount / Promo Corner Strip */}
                    <span className="absolute top-3 left-3 px-2.5 py-1 text-[11px] font-mono font-semibold text-slate-950 bg-[#F59E0B] rounded-md shadow-xs">
                      Hemat {discountPercent}%
                    </span>
                  </button>

                  {/* Product Copy */}
                  <div className="p-5">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 mb-1.5">
                      <span>{product.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#065F46] font-semibold">
                        Hemat ~{formatRupiah(product.estimatedMonthlySaving)}/bln
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug mb-2">
                      {product.name}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                      {product.shortDesc}
                    </p>

                    <p className="text-xs font-medium text-[#065F46] pt-3 border-t border-slate-200/80">
                      {product.energyHighlight}
                    </p>
                  </div>
                </div>

                {/* Price & Action Footer */}
                <div className="px-5 pb-5 pt-1">
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="font-mono tabular-nums text-xl font-bold text-slate-900">
                      {formatRupiah(product.price)}
                    </span>
                    <span className="font-mono tabular-nums text-xs text-slate-400 line-through">
                      {formatRupiah(product.originalPrice)}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => onOpenProduct(product, 'detail')}
                      className="inline-flex items-center justify-center gap-1 px-3 py-2.5 text-xs font-semibold text-[#065F46] bg-white hover:bg-emerald-50 border border-slate-300 hover:border-[#10B981] rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#10B981]"
                    >
                      <span>Detail Produk</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenProduct(product, 'order')}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-white bg-[#065F46] hover:bg-[#054d39] rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#F59E0B]"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      <span>Beli Sekarang</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
