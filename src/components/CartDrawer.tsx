import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { useStore } from '../context/StoreContext'
import { formatRupiah } from '../utils/format'
import ProductImage from './ProductImage'

export default function CartDrawer() {
  const {
    cart,
    products,
    isCartDrawerOpen,
    setCartDrawerOpen,
    updateCartQty,
    removeFromCart,
  } = useStore()
  const { t } = useLanguage()
  const navigate = useNavigate()

  if (!isCartDrawerOpen) return null

  const enriched = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId)
      return product ? { item, product } : null
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)

  const subtotal = enriched.reduce(
    (sum, { item, product }) => sum + product.price * item.quantity,
    0
  )

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={() => setCartDrawerOpen(false)}
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px] transition-opacity"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-emerald-600" />
            <h2 className="text-base font-bold text-slate-900">
              {t.cartDrawer.title} ({enriched.reduce((s, e) => s + e.item.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setCartDrawerOpen(false)}
            aria-label="Tutup keranjang"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-5">
          {enriched.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-800">
                {t.cartDrawer.emptyTitle}
              </h3>
              <p className="mt-1 max-w-xs text-sm text-slate-500">
                {t.cartDrawer.emptyDesc}
              </p>
              <Link
                to="/katalog"
                onClick={() => setCartDrawerOpen(false)}
                className="mt-5 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
              >
                {t.cartDrawer.startShopping}
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {enriched.map(({ item, product }) => (
                <div
                  key={item.key}
                  className="flex gap-3.5 rounded-2xl border border-slate-200/80 p-3"
                >
                  <Link
                    to={`/produk/${product.slug}`}
                    onClick={() => setCartDrawerOpen(false)}
                    className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-slate-100"
                  >
                    <ProductImage src={product.image} alt={product.name} />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <Link
                      to={`/produk/${product.slug}`}
                      onClick={() => setCartDrawerOpen(false)}
                      className="line-clamp-2 text-sm font-semibold text-slate-800 hover:text-emerald-700"
                    >
                      {product.name}
                    </Link>

                    <div className="mt-1 text-xs text-slate-500">
                      {Object.values(item.selectedVariants).join(' • ')}
                    </div>

                    <div className="mt-auto flex items-center justify-between pt-2">
                      <span className="text-sm font-bold text-slate-900 tabular-nums">
                        {formatRupiah(product.price * item.quantity)}
                      </span>

                      <div className="flex items-center gap-1.5">
                        <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50">
                          <button
                            type="button"
                            onClick={() =>
                              item.quantity <= 1
                                ? removeFromCart(item.key)
                                : updateCartQty(item.key, item.quantity - 1)
                            }
                            className="flex h-7 w-7 items-center justify-center text-slate-600 hover:text-slate-900"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-6 text-center text-xs font-bold tabular-nums">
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
                            className="flex h-7 w-7 items-center justify-center text-slate-600 hover:text-slate-900"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          aria-label="Hapus item"
                          className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {enriched.length > 0 && (
          <div className="border-t border-slate-200 bg-slate-50 p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-medium text-slate-600">
                {t.cartDrawer.subtotal}
              </span>
              <span className="text-lg font-extrabold text-slate-900 tabular-nums">
                {formatRupiah(subtotal)}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setCartDrawerOpen(false)
                  navigate('/keranjang')
                }}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 transition hover:bg-slate-100"
              >
                {t.cartDrawer.viewCart}
              </button>
              <button
                type="button"
                onClick={() => {
                  setCartDrawerOpen(false)
                  navigate('/checkout')
                }}
                className="flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700"
              >
                <span>{t.cartDrawer.checkout}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  )
}
