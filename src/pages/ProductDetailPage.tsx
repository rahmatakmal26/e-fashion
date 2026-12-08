import {
  CheckCircle2,
  ChevronRight,
  Heart,
  MapPin,
  Minus,
  Plus,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Star,
  Store,
  Truck,
} from 'lucide-react'
import { FormEvent, useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import ProductImage from '../components/ProductImage'
import { useLanguage } from '../context/LanguageContext'
import { useStore } from '../context/StoreContext'
import { CATEGORIES } from '../data/categories'
import { getCategoryName } from '../i18n/translations'
import { calcDiscountPercent, formatRupiah, formatSoldCount } from '../utils/format'

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const {
    products,
    wishlist,
    user,
    toggleWishlist,
    addToCart,
    buyNow,
    addProductReview,
    showToast,
  } = useStore()
  const { lang, t } = useLanguage()

  const product = products.find((p) => p.slug === slug)

  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({})
  const [quantity, setQuantity] = useState(1)
  const [note, setNote] = useState('')
  const [activeTintIdx, setActiveTintIdx] = useState(0)
  const [activeTab, setActiveTab] = useState<'detail' | 'ulasan' | 'toko'>('detail')

  // Review form state
  const [reviewRating, setReviewRating] = useState(5)
  const [reviewComment, setReviewComment] = useState('')

  useEffect(() => {
    if (!product) return
    const defaults: Record<string, string> = {}
    for (const v of product.variants) {
      if (v.options.length > 0) defaults[v.label] = v.options[0]
    }
    setSelectedVariants(defaults)
    setQuantity(1)
    setNote('')
    setActiveTintIdx(0)
  }, [product?.id])

  if (!product) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h1 className="text-2xl font-extrabold text-slate-900">
          {t.productDetail.notFoundTitle}
        </h1>
        <p className="mt-2 text-sm text-slate-500">{t.productDetail.notFoundDesc}</p>
        <Link
          to="/katalog"
          className="mt-5 inline-flex rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white"
        >
          {t.productDetail.backToCatalog}
        </Link>
      </main>
    )
  }

  const category = CATEGORIES.find((c) => c.id === product.category)
  const isWishlisted = wishlist.includes(product.id)
  const discount = calcDiscountPercent(product.price, product.originalPrice)
  const tints =
    product.galleryColors && product.galleryColors.length > 0
      ? product.galleryColors
      : ['#f8fafc', '#ecfdf5', '#f1f5f9']

  const relatedProducts = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .concat(products.filter((p) => p.id !== product.id && p.category !== product.category))
    .slice(0, 4)

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href)
    showToast(t.productDetail.linkCopied)
  }

  const handleBuyNow = () => {
    buyNow(product, selectedVariants, quantity, note.trim() || undefined)
    navigate('/checkout')
  }

  const handleReviewSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!reviewComment.trim()) return
    addProductReview(product.id, {
      author: user.isLoggedIn ? user.name : t.productDetail.verifiedBuyer,
      rating: reviewRating,
      comment: reviewComment.trim(),
      variant: Object.values(selectedVariants).join(' / ') || t.productDetail.standard,
    })
    setReviewComment('')
    setReviewRating(5)
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      {/* Breadcrumb */}
      <nav className="mb-5 flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500">
        <Link to="/" className="hover:text-emerald-600">
          {t.productDetail.home}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link to="/katalog" className="hover:text-emerald-600">
          {t.productDetail.catalog}
        </Link>
        {category && (
          <>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link to={`/katalog?kategori=${category.id}`} className="hover:text-emerald-600">
              {getCategoryName(category.id, lang)}
            </Link>
          </>
        )}
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="max-w-xs truncate font-semibold text-slate-800 sm:max-w-md">
          {product.name}
        </span>
      </nav>

      {/* Main 3-column Product Grid */}
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Product Visual Gallery */}
        <div className="lg:col-span-4">
          <div className="sticky top-24">
            <div className="relative aspect-square overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xs">
              <ProductImage
                src={product.image}
                alt={product.name}
                bgTint={tints[activeTintIdx]}
              />
              {discount > 0 && (
                <span className="absolute left-3.5 top-3.5 rounded-full bg-rose-600 px-3 py-1 text-xs font-bold text-white shadow-sm">
                  {t.productDetail.savePercent} {discount}%
                </span>
              )}
            </div>

            {/* Thumbnail Angles / Studio Tints */}
            <div className="mt-3 flex items-center gap-2.5">
              {tints.map((tint, idx) => (
                <button
                  key={tint + idx}
                  type="button"
                  onClick={() => setActiveTintIdx(idx)}
                  className={`h-16 w-16 overflow-hidden rounded-xl border-2 transition ${
                    activeTintIdx === idx
                      ? 'border-emerald-600 ring-2 ring-emerald-500/20'
                      : 'border-slate-200 opacity-75 hover:opacity-100'
                  }`}
                >
                  <ProductImage src={product.image} alt={product.name} bgTint={tint} />
                </button>
              ))}
            </div>

            {/* Share & Wishlist */}
            <div className="mt-4 flex gap-2.5">
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-bold transition ${
                  isWishlisted
                    ? 'border-rose-200 bg-rose-50 text-rose-600'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-rose-500' : ''}`} />
                <span>
                  {isWishlisted
                    ? t.productDetail.savedWishlist
                    : t.productDetail.saveWishlist}
                </span>
              </button>
              <button
                type="button"
                onClick={handleShare}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                <Share2 className="h-4 w-4" />
                <span>{t.productDetail.share}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Center: Details, Variants & Tabs */}
        <div className="lg:col-span-5">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
            {product.isOfficialStore && (
              <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Official Store
              </span>
            )}
            <span className="text-slate-400">•</span>
            <span className="text-slate-600">{product.brand}</span>
          </div>

          <h1 className="mt-2 text-xl font-extrabold leading-snug tracking-tight text-slate-900 sm:text-2xl">
            {product.name}
          </h1>

          <div className="mt-2.5 flex flex-wrap items-center gap-3 text-sm text-slate-600">
            <span className="inline-flex items-center gap-1 font-bold text-slate-800">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              {product.rating.toFixed(1)}
              <span className="font-normal text-slate-400">
                ({product.reviewCount} {t.productDetail.reviewsLabel})
              </span>
            </span>
            <span className="text-slate-300">•</span>
            <span>
              {t.productDetail.soldLabel} {formatSoldCount(product.soldCount, lang)}
            </span>
            <span className="text-slate-300">•</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-slate-400" />
              {product.storeCity}
            </span>
          </div>

          {/* Price Block */}
          <div className="mt-5 rounded-2xl border border-slate-200/80 bg-white p-4">
            <div className="text-3xl font-extrabold text-slate-900 tabular-nums">
              {formatRupiah(product.price)}
            </div>
            {product.originalPrice && product.originalPrice > product.price && (
              <div className="mt-1 flex items-center gap-2 text-sm">
                <span className="rounded bg-rose-100 px-1.5 py-0.5 text-xs font-bold text-rose-700">
                  {t.productDetail.discountLabel} {discount}%
                </span>
                <span className="text-slate-400 line-through tabular-nums">
                  {formatRupiah(product.originalPrice)}
                </span>
              </div>
            )}
          </div>

          {/* Variant Selectors */}
          {product.variants.length > 0 && (
            <div className="mt-5 space-y-4">
              {product.variants.map((variant) => (
                <div key={variant.label}>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {t.productDetail.choosePrefix} {variant.label}:{' '}
                    <span className="text-slate-900">
                      {selectedVariants[variant.label]}
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {variant.options.map((option) => {
                      const active = selectedVariants[variant.label] === option
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() =>
                            setSelectedVariants((prev) => ({
                              ...prev,
                              [variant.label]: option,
                            }))
                          }
                          className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                            active
                              ? 'border-emerald-600 bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          {option}
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Shipping Quick Info */}
          <div className="mt-5 space-y-2.5 rounded-2xl border border-slate-200/80 bg-slate-50 p-4 text-xs text-slate-600">
            <div className="flex items-center gap-2.5">
              <Truck className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>
                {product.freeShipping
                  ? t.productDetail.freeShippingText
                  : t.productDetail.regularShippingText}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>{t.productDetail.authenticityGuarantee}</span>
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-7">
            <div className="flex border-b border-slate-200">
              {[
                { id: 'detail', label: t.productDetail.tabDetail },
                { id: 'ulasan', label: `${t.productDetail.tabReviews} (${product.reviews.length})` },
                { id: 'toko', label: t.productDetail.tabStore },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`border-b-2 px-4 py-2.5 text-sm font-bold transition ${
                    activeTab === tab.id
                      ? 'border-emerald-600 text-emerald-700'
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="pt-5">
              {activeTab === 'detail' && (
                <div className="space-y-5">
                  <p className="text-sm leading-relaxed text-slate-700">
                    {product.description}
                  </p>
                  <div className="overflow-hidden rounded-2xl border border-slate-200">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <tbody>
                        {Object.entries(product.specs).map(([k, v], idx) => (
                          <tr
                            key={k}
                            className={idx % 2 === 0 ? 'bg-slate-50/70' : 'bg-white'}
                          >
                            <th className="w-2/5 px-4 py-2.5 font-semibold text-slate-500">
                              {k}
                            </th>
                            <td className="px-4 py-2.5 font-medium text-slate-800">{v}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === 'ulasan' && (
                <div className="space-y-6">
                  {/* Write review */}
                  <form
                    onSubmit={handleReviewSubmit}
                    className="rounded-2xl border border-slate-200 bg-white p-4"
                  >
                    <h3 className="text-sm font-bold text-slate-900">
                      {t.productDetail.writeReview}
                    </h3>
                    <div className="mt-2 flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewRating(star)}
                          className="p-0.5"
                        >
                          <Star
                            className={`h-5 w-5 ${
                              star <= reviewRating
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-slate-300'
                            }`}
                          />
                        </button>
                      ))}
                      <span className="ml-2 text-xs font-semibold text-slate-500">
                        {reviewRating} / 5 {t.productDetail.starsLabel}
                      </span>
                    </div>
                    <textarea
                      rows={2}
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      placeholder={t.productDetail.reviewPlaceholder}
                      className="mt-3 w-full rounded-xl border border-slate-200 p-3 text-sm focus:border-emerald-500 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="mt-2.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                    >
                      {t.productDetail.submitReview}
                    </button>
                  </form>

                  {/* Review list */}
                  <div className="space-y-3">
                    {product.reviews.map((rev) => (
                      <div
                        key={rev.id}
                        className="rounded-2xl border border-slate-200/80 bg-white p-4"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-slate-900">
                            {rev.author}
                          </span>
                          <span className="text-xs text-slate-400">{rev.date}</span>
                        </div>
                        <div className="mt-1 flex items-center gap-1.5">
                          <div className="flex">
                            {[1, 2, 3, 4, 5].map((i) => (
                              <Star
                                key={i}
                                className={`h-3.5 w-3.5 ${
                                  i <= rev.rating
                                    ? 'fill-amber-400 text-amber-400'
                                    : 'text-slate-200'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-xs text-slate-400">
                            • {t.productDetail.variantLabel}: {rev.variant}
                          </span>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-slate-700">
                          {rev.comment}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'toko' && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                      <Store className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5 text-base font-bold text-slate-900">
                        {product.storeName}
                        {product.isOfficialStore && (
                          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        )}
                      </div>
                      <div className="text-xs text-slate-500">
                        {t.productDetail.storeMetaPrefix} {product.storeCity} •{' '}
                        {t.productDetail.storeMetaSuffix}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Sticky Purchase Card */}
        <div className="lg:col-span-3">
          <div className="sticky top-24 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-base font-extrabold text-slate-900">
              {t.productDetail.qtyCardTitle}
            </h2>

            <div className="mt-3 rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-600">
              {t.productDetail.variantLabel}:{' '}
              <strong className="text-slate-900">
                {Object.values(selectedVariants).join(', ') || t.productDetail.standard}
              </strong>
            </div>

            {/* Qty Stepper */}
            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center rounded-xl border border-slate-200">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-9 w-9 items-center justify-center text-slate-600 hover:bg-slate-50"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-10 text-center text-sm font-bold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  className="flex h-9 w-9 items-center justify-center text-slate-600 hover:bg-slate-50"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <span className="text-xs font-medium text-slate-500">
                {t.productDetail.stockAvailable}{' '}
                <strong className="text-slate-800">{product.stock}</strong>
              </span>
            </div>

            {/* Optional Note */}
            <div className="mt-4">
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={t.productDetail.notePlaceholder}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-700 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none"
              />
            </div>

            {/* Subtotal */}
            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
              <span className="text-sm text-slate-500">{t.productDetail.subtotal}</span>
              <span className="text-xl font-extrabold text-slate-900 tabular-nums">
                {formatRupiah(product.price * quantity)}
              </span>
            </div>

            {/* CTAs */}
            <div className="mt-4 space-y-2.5">
              <button
                type="button"
                onClick={() =>
                  addToCart(product, selectedVariants, quantity, note.trim() || undefined, true)
                }
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>{t.productDetail.addToCart}</span>
              </button>
              <button
                type="button"
                onClick={handleBuyNow}
                className="w-full rounded-xl border border-emerald-600 bg-white py-3 text-sm font-bold text-emerald-700 transition hover:bg-emerald-50"
              >
                {t.productDetail.buyNow}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-14 border-t border-slate-200 pt-10">
        <h2 className="mb-5 text-xl font-extrabold text-slate-900">
          {t.productDetail.relatedProducts}
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {relatedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </main>
  )
}
