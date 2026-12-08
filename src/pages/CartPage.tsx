import {
  ArrowRight,
  CheckCircle2,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from 'lucide-react'
import { FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import ProductImage from '../components/ProductImage'
import { useLanguage } from '../context/LanguageContext'
import { useStore } from '../context/StoreContext'
import { VOUCHERS } from '../data/vouchers'
import { formatRupiah } from '../utils/format'

export default function CartPage() {
  const {
    cart,
    products,
    appliedVoucherCode,
    setAppliedVoucherCode,
    updateCartQty,
    removeFromCart,
    removeSelectedCartItems,
    toggleCartItemSelected,
    toggleSelectAllCart,
    updateCartNote,
    toggleWishlist,
    wishlist,
    showToast,
  } = useStore()
  const { t } = useLanguage()
  const navigate = useNavigate()

  const [voucherInput, setVoucherInput] = useState(appliedVoucherCode)

  const enriched = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId)
      return product ? { item, product } : null
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)

  const selectedItems = enriched.filter(({ item }) => item.selected)
  const allSelected = enriched.length > 0 && selectedItems.length === enriched.length
  const totalSelectedQty = selectedItems.reduce((s, e) => s + e.item.quantity, 0)
  const subtotal = selectedItems.reduce(
    (sum, { item, product }) => sum + product.price * item.quantity,
    0
  )

  const activeVoucher = VOUCHERS.find((v) => v.code === appliedVoucherCode)
  let voucherDiscount = 0
  let voucherMessage = ''

  if (activeVoucher) {
    if (subtotal < activeVoucher.minPurchase) {
      voucherMessage = `${t.cart.minPurchaseWarnPrefix} ${formatRupiah(
        activeVoucher.minPurchase
      )} ${t.cart.minPurchaseWarnSuffix} ${activeVoucher.code}`
    } else if (activeVoucher.type === 'percent') {
      voucherDiscount = Math.min(
        Math.round((subtotal * activeVoucher.value) / 100),
        activeVoucher.maxDiscount ?? Infinity
      )
    } else if (activeVoucher.type === 'fixed') {
      voucherDiscount = activeVoucher.value
    }
  }

  const handleApplyVoucher = (codeRaw: string) => {
    const code = codeRaw.trim().toUpperCase()
    if (!code) {
      setAppliedVoucherCode('')
      return
    }
    const found = VOUCHERS.find((v) => v.code === code)
    if (!found) {
      showToast(t.toasts.voucherNotFound, 'error')
      return
    }
    setVoucherInput(found.code)
    setAppliedVoucherCode(found.code)
    showToast(`${found.code} ${t.toasts.voucherApplied}`)
  }

  const handleVoucherForm = (e: FormEvent) => {
    e.preventDefault()
    handleApplyVoucher(voucherInput)
  }

  if (enriched.length === 0) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-emerald-50 text-emerald-600">
          <ShoppingBag className="h-10 w-10" />
        </div>
        <h1 className="mt-5 text-2xl font-extrabold text-slate-900">
          {t.cart.emptyTitle}
        </h1>
        <p className="mt-2 text-sm text-slate-500">{t.cart.emptyDesc}</p>
        <Link
          to="/katalog"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-emerald-700"
        >
          <span>{t.cart.emptyCta}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
        {t.cart.pageTitle}
      </h1>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        {/* Left: Cart Items */}
        <div className="space-y-4 lg:col-span-8">
          {/* Select All Header */}
          <div className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white px-5 py-3.5">
            <label className="flex cursor-pointer items-center gap-3 text-sm font-bold text-slate-800">
              <input
                type="checkbox"
                checked={allSelected}
                onChange={(e) => toggleSelectAllCart(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 accent-emerald-600"
              />
              <span>
                {t.cart.selectAll} ({enriched.length})
              </span>
            </label>
            {selectedItems.length > 0 && (
              <button
                type="button"
                onClick={removeSelectedCartItems}
                className="text-xs font-bold text-rose-600 hover:text-rose-700"
              >
                {t.cart.deleteSelected}
              </button>
            )}
          </div>

          {/* Items list */}
          {enriched.map(({ item, product }) => {
            const isWishlisted = wishlist.includes(product.id)
            return (
              <div
                key={item.key}
                className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5"
              >
                <div className="mb-3 flex items-center gap-1.5 text-xs font-bold text-slate-700">
                  {product.isOfficialStore && (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  )}
                  <span>{product.storeName}</span>
                  <span className="font-normal text-slate-400">• {product.storeCity}</span>
                </div>

                <div className="flex gap-3.5 sm:gap-4">
                  <input
                    type="checkbox"
                    checked={item.selected}
                    onChange={() => toggleCartItemSelected(item.key)}
                    className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 accent-emerald-600"
                  />

                  <Link
                    to={`/produk/${product.slug}`}
                    className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-slate-100 sm:h-24 sm:w-24"
                  >
                    <ProductImage src={product.image} alt={product.name} />
                  </Link>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row">
                      <div>
                        <Link
                          to={`/produk/${product.slug}`}
                          className="line-clamp-2 text-sm font-bold text-slate-900 hover:text-emerald-700 sm:text-base"
                        >
                          {product.name}
                        </Link>
                        <div className="mt-1 text-xs text-slate-500">
                          {t.cart.variant}{' '}
                          {Object.values(item.selectedVariants).join(' / ') ||
                            t.productDetail.standard}
                        </div>
                      </div>
                      <div className="text-left sm:text-right">
                        <div className="text-base font-extrabold text-slate-900 tabular-nums">
                          {formatRupiah(product.price * item.quantity)}
                        </div>
                        {product.originalPrice && (
                          <div className="text-xs text-slate-400 line-through tabular-nums">
                            {formatRupiah(product.originalPrice * item.quantity)}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <input
                        type="text"
                        value={item.note || ''}
                        onChange={(e) => updateCartNote(item.key, e.target.value)}
                        placeholder={t.cart.notePlaceholder}
                        className="w-full max-w-[220px] rounded-lg border border-slate-200 px-2.5 py-1 text-xs text-slate-600 focus:border-emerald-500 focus:outline-none"
                      />

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleWishlist(product.id)}
                          title="Wishlist"
                          className={`rounded-lg p-1.5 transition ${
                            isWishlisted
                              ? 'bg-rose-50 text-rose-500'
                              : 'text-slate-400 hover:bg-slate-100 hover:text-rose-500'
                          }`}
                        >
                          <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-rose-500' : ''}`} />
                        </button>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          title="Delete"
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>

                        <div className="flex items-center rounded-xl border border-slate-200">
                          <button
                            type="button"
                            onClick={() =>
                              item.quantity <= 1
                                ? removeFromCart(item.key)
                                : updateCartQty(item.key, item.quantity - 1)
                            }
                            className="flex h-8 w-8 items-center justify-center text-slate-600 hover:bg-slate-50"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-bold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQty(
                                item.key,
                                Math.min(product.stock, item.quantity + 1)
                              )
                            }
                            className="flex h-8 w-8 items-center justify-center text-slate-600 hover:bg-slate-50"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Right: Summary & Voucher */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 rounded-3xl border border-slate-200 bg-white p-5 shadow-xs">
            <h2 className="text-base font-extrabold text-slate-900">
              {t.cart.summaryTitle}
            </h2>

            {/* Voucher Form */}
            <form onSubmit={handleVoucherForm} className="mt-4">
              <label className="text-xs font-bold text-slate-600">
                {t.cart.voucherLabel}
              </label>
              <div className="mt-1.5 flex gap-2">
                <div className="relative flex-1">
                  <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={voucherInput}
                    onChange={(e) => setVoucherInput(e.target.value.toUpperCase())}
                    placeholder={t.cart.voucherPlaceholder}
                    className="w-full rounded-xl border border-slate-200 py-2 pl-8 pr-3 text-xs font-bold uppercase text-slate-800 placeholder:font-normal focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  {t.cart.apply}
                </button>
              </div>
            </form>

            {/* Quick voucher pills */}
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {VOUCHERS.map((v) => (
                <button
                  key={v.code}
                  type="button"
                  onClick={() => handleApplyVoucher(v.code)}
                  className={`rounded-lg border px-2 py-1 text-[11px] font-bold transition ${
                    appliedVoucherCode === v.code
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-700'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-emerald-300'
                  }`}
                >
                  {v.code}
                </button>
              ))}
              {appliedVoucherCode && (
                <button
                  type="button"
                  onClick={() => {
                    setAppliedVoucherCode('')
                    setVoucherInput('')
                  }}
                  className="inline-flex items-center gap-0.5 rounded-lg px-2 py-1 text-[11px] font-semibold text-rose-600 hover:bg-rose-50"
                >
                  <X className="h-3 w-3" /> {t.cart.removeVoucher}
                </button>
              )}
            </div>

            {voucherMessage && (
              <p className="mt-2 text-xs font-medium text-amber-700">{voucherMessage}</p>
            )}

            {/* Totals */}
            <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>
                  {t.cart.totalPrice} ({totalSelectedQty} {t.cart.itemsUnit})
                </span>
                <span className="font-semibold text-slate-900 tabular-nums">
                  {formatRupiah(subtotal)}
                </span>
              </div>
              {voucherDiscount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>
                    {t.cart.voucherDiscount} ({activeVoucher?.code})
                  </span>
                  <span className="font-bold tabular-nums">
                    -{formatRupiah(voucherDiscount)}
                  </span>
                </div>
              )}
              {activeVoucher?.type === 'shipping' && subtotal >= activeVoucher.minPurchase && (
                <div className="flex justify-between text-emerald-700">
                  <span>
                    {t.cart.shippingVoucher} ({activeVoucher.code})
                  </span>
                  <span className="font-bold">{t.cart.activeAtCheckout}</span>
                </div>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-4">
              <span className="text-sm font-bold text-slate-900">{t.cart.grandTotal}</span>
              <span className="text-xl font-extrabold text-slate-900 tabular-nums">
                {formatRupiah(Math.max(0, subtotal - voucherDiscount))}
              </span>
            </div>

            <button
              type="button"
              disabled={selectedItems.length === 0}
              onClick={() => navigate('/checkout')}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              <span>
                {t.cart.checkoutBtn} ({totalSelectedQty})
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}
