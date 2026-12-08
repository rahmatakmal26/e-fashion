import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Flame,
  Footprints,
  Glasses,
  Layers,
  RotateCcw,
  ShieldCheck,
  Shirt,
  ShoppingBag,
  Sparkles,
  Tag,
  Truck,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import ProductImage from '../components/ProductImage'
import { useLanguage } from '../context/LanguageContext'
import { useStore } from '../context/StoreContext'
import { CATEGORIES } from '../data/categories'
import { VOUCHERS } from '../data/vouchers'
import { getCategoryDesc, getCategoryName, getVoucherInfo } from '../i18n/translations'
import { CategoryId } from '../types'
import { formatRupiah } from '../utils/format'

const SLIDE_META = [
  {
    ctaTo: '/katalog?promo=flashsale',
    gradient: 'from-emerald-950 via-emerald-900 to-teal-800',
    accentBg: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/30',
    featuredProductId: 'prod-1',
  },
  {
    ctaTo: '/katalog?kategori=atasan',
    gradient: 'from-slate-900 via-slate-800 to-emerald-900',
    accentBg: 'bg-amber-400/20 text-amber-200 border-amber-300/30',
    featuredProductId: 'prod-3',
  },
  {
    ctaTo: '/katalog?kategori=sepatu',
    gradient: 'from-teal-950 via-emerald-800 to-slate-900',
    accentBg: 'bg-sky-400/20 text-sky-100 border-sky-300/30',
    featuredProductId: 'prod-7',
  },
]

const TRUST_ICONS = [ShieldCheck, Truck, Tag, RotateCcw]

const CATEGORY_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Shirt,
  Layers,
  Tag,
  Footprints,
  ShoppingBag,
  Glasses,
}

export default function HomePage() {
  const { products, showToast } = useStore()
  const { lang, t } = useLanguage()
  const [slideIdx, setSlideIdx] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [activeTab, setActiveTab] = useState<'semua' | CategoryId>('semua')
  const [copiedCode, setCopiedCode] = useState<string | null>(null)
  const [secondsLeft, setSecondsLeft] = useState(4 * 3600 + 38 * 60 + 42)

  useEffect(() => {
    if (isPaused) return
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % t.home.slides.length)
    }, 6000)
    return () => window.clearInterval(timer)
  }, [isPaused, t.home.slides.length])

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 4 * 3600 + 38 * 60 + 42))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [])

  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, '0')
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0')
  const secs = String(secondsLeft % 60).padStart(2, '0')

  const slideCopy = t.home.slides[slideIdx]
  const slideMeta = SLIDE_META[slideIdx]
  const featuredProduct =
    products.find((p) => p.id === slideMeta.featuredProductId) || products[0]
  const flashSaleProducts = products.filter((p) => p.isFlashSale).slice(0, 4)

  const filteredCatalog =
    activeTab === 'semua'
      ? products.slice(0, 8)
      : products.filter((p) => p.category === activeTab).slice(0, 8)

  const handleCopyVoucher = (code: string) => {
    navigator.clipboard?.writeText(code)
    setCopiedCode(code)
    showToast(`${code} ${t.toasts.voucherCopied}`)
    window.setTimeout(() => setCopiedCode(null), 2000)
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      {/* Hero Carousel */}
      <section
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${slideMeta.gradient} p-6 text-white shadow-xl sm:p-10 lg:p-12`}
      >
        {/* Subtle Artistic Line Overlay */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 420"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        >
          <path
            d="M -40 360 C 260 220, 480 410, 820 190 C 980 90, 1100 130, 1240 40"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.35"
            strokeWidth="1.5"
          />
          <path
            d="M -40 390 C 280 250, 500 435, 845 215 C 1005 115, 1125 155, 1240 75"
            fill="none"
            stroke="#a7f3d0"
            strokeOpacity="0.35"
            strokeWidth="1"
            strokeDasharray="6 6"
          />
          <circle
            cx="1080"
            cy="75"
            r="140"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
        </svg>
        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-7">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${slideMeta.accentBg}`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              {slideCopy.badge}
            </span>
            <h1 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
              {slideCopy.title}
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-emerald-100/90 sm:text-base">
              {slideCopy.subtitle}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to={slideMeta.ctaTo}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-emerald-900 shadow-lg transition hover:bg-emerald-50"
              >
                <span>{slideCopy.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/katalog"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                {t.home.exploreCatalog}
              </Link>
            </div>
          </div>

          {/* Right Featured Product Card */}
          <div className="lg:col-span-5">
            <Link
              to={`/produk/${featuredProduct.slug}`}
              className="group flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md transition hover:bg-white/15 sm:p-5"
            >
              <div className="h-28 w-28 shrink-0 overflow-hidden rounded-xl bg-white sm:h-32 sm:w-32">
                <ProductImage
                  src={featuredProduct.image}
                  alt={featuredProduct.name}
                  className="group-hover:scale-105"
                />
              </div>
              <div className="min-w-0 flex-1">
                <span className="inline-block rounded-md bg-amber-400 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-900">
                  {t.home.featuredProduct}
                </span>
                <h2 className="mt-2 line-clamp-2 text-sm font-bold text-white sm:text-base">
                  {featuredProduct.name}
                </h2>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-lg font-extrabold text-emerald-300 tabular-nums">
                    {formatRupiah(featuredProduct.price)}
                  </span>
                  {featuredProduct.originalPrice && (
                    <span className="text-xs text-white/60 line-through tabular-nums">
                      {formatRupiah(featuredProduct.originalPrice)}
                    </span>
                  )}
                </div>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-emerald-200 group-hover:underline">
                  {t.home.viewDetail} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {t.home.slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setSlideIdx(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === slideIdx ? 'w-7 bg-white' : 'w-2 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() =>
                setSlideIdx(
                  (prev) => (prev - 1 + t.home.slides.length) % t.home.slides.length
                )
              }
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => setSlideIdx((prev) => (prev + 1) % t.home.slides.length)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {t.home.trust.map((item, idx) => {
          const Icon = TRUST_ICONS[idx] || ShieldCheck
          return (
            <div
              key={item.title}
              className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-xs"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="truncate text-xs font-bold text-slate-900 sm:text-sm">
                  {item.title}
                </div>
                <div className="truncate text-[11px] text-slate-500 sm:text-xs">
                  {item.desc}
                </div>
              </div>
            </div>
          )
        })}
      </section>

      {/* Popular Categories */}
      <section className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-slate-900">
              {t.home.popularCategories}
            </h2>
            <p className="text-sm text-slate-500">{t.home.popularCategoriesSub}</p>
          </div>
          <Link
            to="/katalog"
            className="inline-flex items-center gap-1 text-sm font-bold text-emerald-600 hover:text-emerald-700"
          >
            {t.home.viewAll} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICON_MAP[cat.iconName] || Shirt
            return (
              <Link
                key={cat.id}
                to={`/katalog?kategori=${cat.id}`}
                className="group flex flex-col items-center rounded-2xl border border-slate-200/80 bg-white p-4 text-center transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 transition group-hover:bg-emerald-600 group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="mt-3 text-sm font-bold text-slate-800 group-hover:text-emerald-700">
                  {getCategoryName(cat.id, lang)}
                </span>
                <span className="mt-1 line-clamp-1 text-[11px] text-slate-500">
                  {getCategoryDesc(cat.id, lang)}
                </span>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Flash Sale */}
      <section className="mt-12 rounded-3xl border border-amber-200/70 bg-gradient-to-b from-amber-50/85 to-white/90 p-5 backdrop-blur-sm sm:p-7">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500 text-white shadow-sm">
                <Flame className="h-5 w-5" />
              </span>
              <h2 className="text-xl font-extrabold tracking-tight text-slate-900">
                {t.home.flashSaleTitle}
              </h2>
            </div>

            <div className="flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-bold text-white tabular-nums">
              <Clock className="h-3.5 w-3.5 text-amber-400" />
              <span>{t.home.endsIn}</span>
              <span className="ml-1 rounded bg-rose-600 px-1.5 py-0.5">{hrs}</span>
              <span>:</span>
              <span className="rounded bg-rose-600 px-1.5 py-0.5">{mins}</span>
              <span>:</span>
              <span className="rounded bg-rose-600 px-1.5 py-0.5">{secs}</span>
            </div>
          </div>

          <Link
            to="/katalog?promo=flashsale"
            className="inline-flex items-center gap-1 text-sm font-bold text-amber-700 hover:text-amber-800"
          >
            {t.home.viewAllPromos} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {flashSaleProducts.map((product) => (
            <ProductCard key={product.id} product={product} showFlashSaleBar />
          ))}
        </div>
      </section>

      {/* Recommended + Tabs */}
      <section className="mt-12">
        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-slate-900">
              {t.home.recommendedTitle}
            </h2>
            <p className="text-sm text-slate-500">{t.home.recommendedSub}</p>
          </div>

          <div className="flex gap-1.5 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setActiveTab('semua')}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-bold transition ${
                activeTab === 'semua'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {t.home.tabAll}
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveTab(cat.id)}
                className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-bold transition ${
                  activeTab === cat.id
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {getCategoryName(cat.id, lang)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredCatalog.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/katalog"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-800 shadow-xs transition hover:border-emerald-400 hover:text-emerald-700"
          >
            <span>
              {t.home.viewAllCatalogPrefix} {products.length} {t.home.viewAllCatalogSuffix}
            </span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Vouchers & Deals */}
      <section className="mt-14">
        <div className="mb-4">
          <h2 className="text-xl font-extrabold tracking-tight text-slate-900">
            {t.home.voucherTitle}
          </h2>
          <p className="text-sm text-slate-500">{t.home.voucherSub}</p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {VOUCHERS.map((voucher) => {
            const isCopied = copiedCode === voucher.code
            const info = getVoucherInfo(voucher.code, voucher.title, voucher.description, lang)
            return (
              <div
                key={voucher.code}
                className="flex flex-col justify-between rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50/80 via-white to-white p-5"
              >
                <div>
                  <span className="inline-block rounded-md bg-emerald-100 px-2.5 py-1 text-[11px] font-extrabold tracking-wider text-emerald-800">
                    {voucher.code}
                  </span>
                  <h3 className="mt-2.5 text-base font-bold text-slate-900">
                    {info.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {info.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-dashed border-emerald-200 pt-3">
                  <span className="text-[11px] font-medium text-slate-500">
                    {t.home.minSpend} {formatRupiah(voucher.minPurchase)}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyVoucher(voucher.code)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                      isCopied
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-900 text-white hover:bg-emerald-700'
                    }`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>{t.home.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{t.home.copyCode}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </main>
  )
}
