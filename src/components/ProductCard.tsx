import { CheckCircle2, Heart, ShoppingBag, Star, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { useStore } from '../context/StoreContext'
import { Product } from '../types'
import { calcDiscountPercent, formatRupiah, formatSoldCount } from '../utils/format'
import ProductImage from './ProductImage'

interface ProductCardProps {
  product: Product
  showFlashSaleBar?: boolean
}

export default function ProductCard({
  product,
  showFlashSaleBar = false,
}: ProductCardProps) {
  const { wishlist, toggleWishlist, addToCart } = useStore()
  const { lang, t } = useLanguage()
  const isWishlisted = wishlist.includes(product.id)
  const discount = calcDiscountPercent(product.price, product.originalPrice)

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-300/80 hover:shadow-lg hover:shadow-slate-900/5">
      {/* Image area */}
      <div className="relative aspect-square overflow-hidden bg-slate-50">
        <Link to={`/produk/${product.slug}`} className="block h-full w-full">
          <ProductImage
            src={product.image}
            alt={product.name}
            className="group-hover:scale-105"
          />
        </Link>

        {/* Top-left badges */}
        <div className="pointer-events-none absolute left-2.5 top-2.5 flex flex-col gap-1.5">
          {product.isFlashSale && (
            <span className="inline-flex items-center rounded-full bg-amber-500 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-white shadow-sm">
              FLASH SALE
            </span>
          )}
          {discount > 0 && (
            <span className="inline-flex w-fit items-center rounded-full bg-rose-600 px-2 py-0.5 text-[11px] font-bold text-white shadow-sm">
              -{discount}%
            </span>
          )}
        </div>

        {/* Top-right wishlist button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={isWishlisted ? 'Hapus dari wishlist' : 'Simpan ke wishlist'}
          className={`absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full border transition ${
            isWishlisted
              ? 'border-rose-200 bg-rose-50 text-rose-500 shadow-sm'
              : 'border-slate-200/80 bg-white/90 text-slate-500 hover:border-rose-200 hover:text-rose-500'
          }`}
        >
          <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-rose-500' : ''}`} />
        </button>

        {/* Bottom-left free shipping pill */}
        {product.freeShipping && (
          <div className="pointer-events-none absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-md bg-emerald-600/95 px-2 py-0.5 text-[11px] font-semibold text-white shadow-sm">
            <Truck className="h-3 w-3" />
            <span>{t.productCard.freeShipping}</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-3.5">
        {/* Store badge */}
        <div className="mb-1 flex items-center gap-1 text-[11px] font-medium text-slate-500">
          {product.isOfficialStore && (
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
          )}
          <span className="truncate">{product.storeName}</span>
        </div>

        {/* Title */}
        <Link
          to={`/produk/${product.slug}`}
          className="line-clamp-2 min-h-[2.5rem] text-sm font-semibold leading-snug text-slate-800 transition group-hover:text-emerald-700"
        >
          {product.name}
        </Link>

        {/* Price */}
        <div className="mt-2">
          <div className="text-base font-bold text-slate-900 tabular-nums">
            {formatRupiah(product.price)}
          </div>
          {product.originalPrice && product.originalPrice > product.price ? (
            <div className="mt-0.5 flex items-center gap-1.5 text-xs">
              <span className="text-slate-400 line-through tabular-nums">
                {formatRupiah(product.originalPrice)}
              </span>
            </div>
          ) : (
            <div className="mt-0.5 h-4" />
          )}
        </div>

        {/* Rating & Sold */}
        <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          <span className="font-semibold text-slate-700">{product.rating.toFixed(1)}</span>
          <span className="text-slate-300">•</span>
          <span>
            {t.productCard.sold} {formatSoldCount(product.soldCount, lang)}
          </span>
        </div>

        {/* Flash sale bar */}
        {showFlashSaleBar && typeof product.flashSaleSoldPercent === 'number' && (
          <div className="mt-2.5">
            <div className="mb-1 flex items-center justify-between text-[11px] font-semibold">
              <span className="text-amber-700">
                {product.flashSaleSoldPercent >= 85
                  ? t.productCard.almostGone
                  : t.productCard.sellingFast}
              </span>
              <span className="text-slate-500">{product.flashSaleSoldPercent}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-amber-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-500 to-rose-500"
                style={{ width: `${product.flashSaleSoldPercent}%` }}
              />
            </div>
          </div>
        )}

        {/* Quick Add Button */}
        <div className="mt-auto pt-3">
          <button
            type="button"
            onClick={() => addToCart(product, undefined, 1, undefined, false)}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-emerald-600/20 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700 transition hover:bg-emerald-600 hover:text-white active:scale-[0.98]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>{t.productCard.addToCart}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
