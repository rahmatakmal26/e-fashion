import {
  CheckCircle2,
  Clock,
  Copy,
  Package,
  QrCode,
  ShieldCheck,
  Truck,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ProductImage from '../components/ProductImage'
import { useLanguage } from '../context/LanguageContext'
import { useStore } from '../context/StoreContext'
import { getOrderStatusLabel, getPaymentInfo, getShippingInfo } from '../i18n/translations'
import { formatRupiah } from '../utils/format'

export default function OrderPaymentPage() {
  const { orderId } = useParams<{ orderId: string }>()
  const { orders, advanceOrderStatus, showToast } = useStore()
  const { lang, t } = useLanguage()
  const [secondsLeft, setSecondsLeft] = useState(23 * 3600 + 59 * 60 + 48)

  const order = orders.find((o) => o.id === orderId)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [])

  if (!order) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-2xl font-extrabold text-slate-900">
          {t.orderPayment.notFoundTitle}
        </h1>
        <p className="mt-2 text-sm text-slate-500">{t.orderPayment.notFoundDesc}</p>
        <Link
          to="/profil?tab=pesanan"
          className="mt-5 inline-flex rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white"
        >
          {t.orderPayment.viewOrderHistory}
        </Link>
      </main>
    )
  }

  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, '0')
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0')
  const secs = String(secondsLeft % 60).padStart(2, '0')

  const isWaiting = order.status === 'Menunggu Pembayaran'
  const isQrisOrWallet = order.paymentMethod.group === 'E-Wallet & QRIS'
  const vaNumber = `8801 ${order.address.phone.replace(/\D/g, '').slice(0, 12) || '081234567890'}`

  const paymentInfo = getPaymentInfo(
    order.paymentMethod.id,
    order.paymentMethod.name,
    order.paymentMethod.description,
    lang
  )
  const shippingInfo = getShippingInfo(
    order.shipping.id,
    order.shipping.name,
    order.shipping.eta,
    lang
  )

  const handleCopy = (val: string, label: string) => {
    navigator.clipboard?.writeText(val)
    showToast(`${label} ${lang === 'en' ? 'copied!' : 'disalin!'}`)
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      {isWaiting ? (
        /* Waiting for Payment Simulation View */
        <div className="space-y-6">
          <div className="rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 to-white p-6 text-center shadow-xs sm:p-8">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
              <Clock className="h-7 w-7" />
            </div>
            <h1 className="mt-4 text-2xl font-extrabold text-slate-900">
              {t.orderPayment.completePaymentTitle}
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              {t.orderPayment.invoiceNo}{' '}
              <strong className="text-slate-900">{order.invoiceNumber}</strong>
            </p>
            <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-1.5 text-xs font-extrabold text-amber-800 tabular-nums">
              <span>{t.orderPayment.timeLimit}</span>
              <span>
                {hrs} : {mins} : {secs}
              </span>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  {t.orderPayment.paymentMethodLabel}
                </div>
                <div className="mt-1 text-lg font-extrabold text-slate-900">
                  {paymentInfo.name}
                </div>
              </div>
              <div className="text-left sm:text-right">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  {t.orderPayment.totalBillLabel}
                </div>
                <div className="mt-1 flex items-center gap-2 text-2xl font-extrabold text-emerald-700 tabular-nums">
                  <span>{formatRupiah(order.total)}</span>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(String(order.total), t.orderPayment.totalBillLabel)
                    }
                    className="rounded-lg bg-slate-100 p-1.5 text-slate-600 hover:text-emerald-700"
                    title="Copy"
                  >
                    <Copy className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {isQrisOrWallet ? (
              <div className="my-6 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
                <div className="flex h-44 w-44 items-center justify-center rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
                  <QrCode className="h-32 w-32 text-slate-900" strokeWidth={1.3} />
                </div>
                <p className="mt-3 text-xs font-semibold text-slate-600">
                  {t.orderPayment.qrisInstruction}
                </p>
              </div>
            ) : (
              <div className="my-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <div className="text-xs font-semibold text-slate-500">
                  {t.orderPayment.vaNumberLabel}
                </div>
                <div className="mt-1.5 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xl font-extrabold tracking-wider text-slate-900 tabular-nums sm:text-2xl">
                    {vaNumber}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(vaNumber.replace(/\s/g, ''), t.orderPayment.vaNumberLabel)
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-800 hover:border-emerald-400 hover:text-emerald-700"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span>{t.orderPayment.copyVa}</span>
                  </button>
                </div>
              </div>
            )}

            {/* Demo Simulation Button */}
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
              <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <div>
                    <div className="text-sm font-bold text-emerald-950">
                      {t.orderPayment.demoModeTitle}
                    </div>
                    <p className="text-xs text-emerald-800">
                      {t.orderPayment.demoModeDesc}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => advanceOrderStatus(order.id, 'Diproses')}
                  className="w-full shrink-0 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-md shadow-emerald-600/20 transition hover:bg-emerald-700 sm:w-auto"
                >
                  {t.orderPayment.simulatePaymentBtn}
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Paid & Tracking Confirmation View */
        <div className="space-y-6">
          <div className="rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-600 to-teal-700 p-6 text-center text-white shadow-lg sm:p-8">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 text-white backdrop-blur-sm">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h1 className="mt-4 text-2xl font-extrabold">{t.orderPayment.paidTitle}</h1>
            <p className="mt-1 text-sm text-emerald-100">
              Invoice <strong>{order.invoiceNumber}</strong> • {t.orderPayment.currentStatus}{' '}
              <span className="rounded-full bg-white/20 px-2.5 py-0.5 font-bold">
                {getOrderStatusLabel(order.status, lang)}
              </span>
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                to="/profil?tab=pesanan"
                className="rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-emerald-800 shadow-sm hover:bg-emerald-50"
              >
                {t.orderPayment.viewOrderHistory}
              </Link>
              <Link
                to="/"
                className="rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-bold text-white hover:bg-white/20"
              >
                {t.orderPayment.backShopping}
              </Link>
            </div>
          </div>

          {/* Tracking Timeline */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-base font-extrabold text-slate-900">
                <Truck className="h-5 w-5 text-emerald-600" />
                {t.orderPayment.shippingStatusTitle} ({shippingInfo.name})
              </h2>
              {order.status === 'Diproses' && (
                <button
                  type="button"
                  onClick={() => advanceOrderStatus(order.id, 'Dikirim')}
                  className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  {t.orderPayment.simulateShipped}
                </button>
              )}
              {order.status === 'Dikirim' && (
                <button
                  type="button"
                  onClick={() => advanceOrderStatus(order.id, 'Selesai')}
                  className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  {t.orderPayment.confirmReceived}
                </button>
              )}
            </div>

            <div className="mt-5 space-y-4">
              {order.trackingSteps.map((step, idx) => (
                <div key={idx} className="flex gap-3.5">
                  <div className="flex flex-col items-center">
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full ${
                        step.completed
                          ? 'bg-emerald-600 text-white'
                          : 'border-2 border-slate-200 bg-white'
                      }`}
                    >
                      {step.completed && <CheckCircle2 className="h-3.5 w-3.5" />}
                    </span>
                    {idx < order.trackingSteps.length - 1 && (
                      <span
                        className={`my-1 h-6 w-0.5 ${
                          step.completed ? 'bg-emerald-200' : 'bg-slate-200'
                        }`}
                      />
                    )}
                  </div>
                  <div className="pb-2">
                    <div
                      className={`text-sm font-bold ${
                        step.completed ? 'text-slate-900' : 'text-slate-400'
                      }`}
                    >
                      {step.title}
                    </div>
                    <div className="text-xs text-slate-500">{step.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Order Items Summary */}
      <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6">
        <h2 className="flex items-center gap-2 text-base font-extrabold text-slate-900">
          <Package className="h-5 w-5 text-emerald-600" />
          {t.orderPayment.itemsAddressTitle}
        </h2>
        <div className="mt-4 divide-y divide-slate-100">
          {order.items.map((item, i) => (
            <div key={i} className="flex items-center gap-4 py-3 first:pt-0 last:pb-0">
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-slate-100">
                <ProductImage src={item.image} alt={item.name} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-bold text-slate-900">{item.name}</div>
                <div className="text-xs text-slate-500">
                  {item.quantity} × {formatRupiah(item.price)}
                </div>
              </div>
              <div className="text-sm font-bold text-slate-900 tabular-nums">
                {formatRupiah(item.price * item.quantity)}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 border-t border-slate-100 pt-4 text-xs text-slate-600">
          <span className="font-bold text-slate-800">{t.orderPayment.shipTo}</span>{' '}
          {order.address.recipientName} ({order.address.phone}) — {order.address.street}, Kec.{' '}
          {order.address.district}, {order.address.city} {order.address.postalCode}
        </div>
      </div>
    </main>
  )
}
