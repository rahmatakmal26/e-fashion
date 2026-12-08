import { Filter, RotateCcw, Search, SlidersHorizontal, Star, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { useLanguage } from '../context/LanguageContext'
import { useStore } from '../context/StoreContext'
import { CATEGORIES } from '../data/categories'
import { getCategoryName } from '../i18n/translations'
import { CategoryId } from '../types'

type SortKey = 'relevan' | 'terlaris' | 'termurah' | 'termahal' | 'rating'

export default function CatalogPage() {
  const { products } = useStore()
  const { lang, t } = useLanguage()
  const [searchParams, setSearchParams] = useSearchParams()
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false)

  const selectedCategory = (searchParams.get('kategori') || '') as CategoryId | ''
  const searchQuery = searchParams.get('q') || ''
  const promoFilter = searchParams.get('promo') || ''

  const [minPrice, setMinPrice] = useState<string>('')
  const [maxPrice, setMaxPrice] = useState<string>('')
  const [minRating, setMinRating] = useState<number>(0)
  const [onlyDiscount, setOnlyDiscount] = useState<boolean>(false)
  const [onlyFreeShipping, setOnlyFreeShipping] = useState<boolean>(false)
  const [sortBy, setSortBy] = useState<SortKey>('relevan')

  const setCategoryParam = (cat: string) => {
    const next = new URLSearchParams(searchParams)
    if (cat) next.set('kategori', cat)
    else next.delete('kategori')
    setSearchParams(next)
  }

  const clearParam = (key: string) => {
    const next = new URLSearchParams(searchParams)
    next.delete(key)
    setSearchParams(next)
  }

  const resetAllFilters = () => {
    setSearchParams({})
    setMinPrice('')
    setMaxPrice('')
    setMinRating(0)
    setOnlyDiscount(false)
    setOnlyFreeShipping(false)
    setSortBy('relevan')
  }

  const applyPricePreset = (min?: number, max?: number) => {
    setMinPrice(min ? String(min) : '')
    setMaxPrice(max ? String(max) : '')
  }

  const filteredProducts = useMemo(() => {
    const min = minPrice ? Number(minPrice) : 0
    const max = maxPrice ? Number(maxPrice) : Infinity
    const q = searchQuery.trim().toLowerCase()

    const list = products.filter((p) => {
      if (selectedCategory && p.category !== selectedCategory) return false
      if (promoFilter === 'flashsale' && !p.isFlashSale) return false
      if (q) {
        const hay = `${p.name} ${p.brand} ${p.description} ${p.storeName}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      if (p.price < min || p.price > max) return false
      if (minRating > 0 && p.rating < minRating) return false
      if (onlyDiscount && (!p.originalPrice || p.originalPrice <= p.price)) return false
      if (onlyFreeShipping && !p.freeShipping) return false
      return true
    })

    return [...list].sort((a, b) => {
      if (sortBy === 'terlaris') return b.soldCount - a.soldCount
      if (sortBy === 'termurah') return a.price - b.price
      if (sortBy === 'termahal') return b.price - a.price
      if (sortBy === 'rating') return b.rating - a.rating
      return 0
    })
  }, [
    products,
    selectedCategory,
    promoFilter,
    searchQuery,
    minPrice,
    maxPrice,
    minRating,
    onlyDiscount,
    onlyFreeShipping,
    sortBy,
  ])

  const activeCategoryObj = CATEGORIES.find((c) => c.id === selectedCategory)

  const filterPanel = (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
          {t.catalog.categoryLabel}
        </h3>
        <div className="mt-2.5 space-y-1">
          <button
            type="button"
            onClick={() => setCategoryParam('')}
            className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm font-semibold transition ${
              !selectedCategory
                ? 'bg-emerald-50 text-emerald-700'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <span>{t.catalog.allCategories}</span>
            <span className="text-xs text-slate-400">{products.length}</span>
          </button>
          {CATEGORIES.map((cat) => {
            const count = products.filter((p) => p.category === cat.id).length
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategoryParam(cat.id)}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm font-semibold transition ${
                  selectedCategory === cat.id
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span>{getCategoryName(cat.id, lang)}</span>
                <span className="text-xs text-slate-400">{count}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Price */}
      <div className="border-t border-slate-100 pt-5">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
          {t.catalog.priceRangeLabel}
        </h3>
        <div className="mt-2.5 grid grid-cols-2 gap-2">
          <input
            type="number"
            placeholder={t.catalog.minPrice}
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium focus:border-emerald-500 focus:outline-none"
          />
          <input
            type="number"
            placeholder={t.catalog.maxPrice}
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium focus:border-emerald-500 focus:outline-none"
          />
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => applyPricePreset(undefined, 300000)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:border-emerald-300 hover:text-emerald-700"
          >
            {t.catalog.under300k}
          </button>
          <button
            type="button"
            onClick={() => applyPricePreset(300000, 800000)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:border-emerald-300 hover:text-emerald-700"
          >
            {t.catalog.range300to800k}
          </button>
          <button
            type="button"
            onClick={() => applyPricePreset(800000, undefined)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:border-emerald-300 hover:text-emerald-700"
          >
            {t.catalog.above800k}
          </button>
        </div>
      </div>

      {/* Rating */}
      <div className="border-t border-slate-100 pt-5">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
          {t.catalog.minRatingLabel}
        </h3>
        <div className="mt-2.5 space-y-1.5">
          {[4.9, 4.8, 4.5].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setMinRating(minRating === r ? 0 : r)}
              className={`flex w-full items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                minRating === r
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              <span>
                Rating {r}+ {t.catalog.ratingUp}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Toggles */}
      <div className="space-y-2.5 border-t border-slate-100 pt-5">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
          {t.catalog.offersLabel}
        </h3>
        <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-slate-700">
          <input
            type="checkbox"
            checked={onlyDiscount}
            onChange={(e) => setOnlyDiscount(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 accent-emerald-600"
          />
          <span>{t.catalog.onlyDiscount}</span>
        </label>
        <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-slate-700">
          <input
            type="checkbox"
            checked={onlyFreeShipping}
            onChange={(e) => setOnlyFreeShipping(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 accent-emerald-600"
          />
          <span>{t.catalog.onlyFreeShipping}</span>
        </label>
      </div>

      <button
        type="button"
        onClick={resetAllFilters}
        className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-slate-700 transition hover:bg-slate-50"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        <span>{t.catalog.resetAll}</span>
      </button>
    </div>
  )

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
            {promoFilter === 'flashsale'
              ? t.catalog.flashSaleTitle
              : activeCategoryObj
              ? getCategoryName(activeCategoryObj.id, lang)
              : searchQuery
              ? `${t.catalog.searchTitlePrefix} "${searchQuery}"`
              : t.catalog.allProductsTitle}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {t.catalog.showingPrefix}{' '}
            <strong className="text-slate-800">{filteredProducts.length}</strong>{' '}
            {t.catalog.showingSuffix}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIsMobileFilterOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 lg:hidden"
          >
            <Filter className="h-4 w-4" />
            <span>{t.catalog.filterBtn}</span>
          </button>

          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2">
            <SlidersHorizontal className="h-4 w-4 text-slate-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              aria-label="Sort products"
              className="bg-transparent text-sm font-semibold text-slate-700 focus:outline-none"
            >
              <option value="relevan">{t.catalog.sortRelevant}</option>
              <option value="terlaris">{t.catalog.sortBestSeller}</option>
              <option value="termurah">{t.catalog.sortLowest}</option>
              <option value="termahal">{t.catalog.sortHighest}</option>
              <option value="rating">{t.catalog.sortRating}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Active filter chips */}
      {(selectedCategory ||
        searchQuery ||
        promoFilter ||
        minPrice ||
        maxPrice ||
        minRating > 0 ||
        onlyDiscount ||
        onlyFreeShipping) && (
        <div className="mb-5 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500">
            {t.catalog.activeFilters}
          </span>
          {activeCategoryObj && (
            <button
              type="button"
              onClick={() => clearParam('kategori')}
              className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700"
            >
              {getCategoryName(activeCategoryObj.id, lang)} <X className="h-3.5 w-3.5" />
            </button>
          )}
          {searchQuery && (
            <button
              type="button"
              onClick={() => clearParam('q')}
              className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700"
            >
              {t.catalog.searchChip} &ldquo;{searchQuery}&rdquo; <X className="h-3.5 w-3.5" />
            </button>
          )}
          {promoFilter && (
            <button
              type="button"
              onClick={() => clearParam('promo')}
              className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700"
            >
              Flash Sale <X className="h-3.5 w-3.5" />
            </button>
          )}
          {(minPrice || maxPrice) && (
            <button
              type="button"
              onClick={() => applyPricePreset()}
              className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700"
            >
              {t.catalog.priceChip} {minPrice || '0'} – {maxPrice || '∞'}{' '}
              <X className="h-3.5 w-3.5" />
            </button>
          )}
          {minRating > 0 && (
            <button
              type="button"
              onClick={() => setMinRating(0)}
              className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700"
            >
              Rating {minRating}+ <X className="h-3.5 w-3.5" />
            </button>
          )}
          {onlyDiscount && (
            <button
              type="button"
              onClick={() => setOnlyDiscount(false)}
              className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700"
            >
              {t.catalog.onlyDiscount} <X className="h-3.5 w-3.5" />
            </button>
          )}
          {onlyFreeShipping && (
            <button
              type="button"
              onClick={() => setOnlyFreeShipping(false)}
              className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700"
            >
              {t.catalog.onlyFreeShipping} <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-24 rounded-2xl border border-slate-200/80 bg-white p-5">
            {filterPanel}
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <Search className="h-7 w-7" />
              </div>
              <h2 className="mt-4 text-lg font-bold text-slate-900">
                {t.catalog.emptyTitle}
              </h2>
              <p className="mt-1 max-w-md text-sm text-slate-500">
                {t.catalog.emptyDesc}
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="mt-5 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
              >
                {t.catalog.resetFilterBtn}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  showFlashSaleBar={promoFilter === 'flashsale'}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            onClick={() => setIsMobileFilterOpen(false)}
            className="fixed inset-0 bg-slate-900/40"
          />
          <div className="relative z-10 h-full w-80 max-w-full overflow-y-auto bg-white p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-base font-bold text-slate-900">
                {t.catalog.filterTitle}
              </h2>
              <button
                type="button"
                onClick={() => setIsMobileFilterOpen(false)}
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {filterPanel}
          </div>
        </div>
      )}
    </main>
  )
}
