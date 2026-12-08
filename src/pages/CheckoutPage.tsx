import {
  Check,
  CheckCircle2,
  CreditCard,
  MapPin,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Truck,
  X,
} from 'lucide-react'
import { FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import ProductImage from '../components/ProductImage'
import { useLanguage } from '../context/LanguageContext'
import { useStore } from '../context/StoreContext'
import { PAYMENT_METHODS, SHIPPING_OPTIONS } from '../data/checkoutOptions'
import { VOUCHERS } from '../data/vouchers'
import {
  getPaymentGroupLabel,
  getPaymentInfo,
  getShippingInfo,
} from '../i18n/translations'
import { Address } from '../types'
import { formatRupiah } from '../utils/format'

export default function CheckoutPage() {
  const {
    cart,
    products,
    addresses,
    appliedVoucherCode,
    setAppliedVoucherCode,
    addAddress,
    createOrder,
    showToast,
  } = useStore()
  const { lang, t } = useLanguage()
  const navigate = useNavigate()

  const defaultAddr = addresses.find((a) => a.isDefault) || addresses[0]
  const [selectedAddressId, setSelectedAddressId] = useState<string>(defaultAddr?.id || '')
  const [selectedShippingId, setSelectedShippingId] = useState<string>(SHIPPING_OPTIONS[0].id)
  const [selectedPaymentId, setSelectedPaymentId] = useState<string>(PAYMENT_METHODS[0].id)
  const [useInsurance, setUseInsurance] = useState<boolean>(true)
  const [voucherInput, setVoucherInput] = useState(appliedVoucherCode)
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false)

  // New Address Form
  const [newLabel, setNewLabel] = useState('Rumah')
  const [newRecipient, setNewRecipient] = useState('')
  const [newPhone, setNewPhone] = useState('')
  const [newStreet, setNewStreet] = useState('')
  const [newDistrict, setNewDistrict] = useState('')
  const [newCity, setNewCity] = useState('')
  const [newPostal, setNewPostal] = useState('')

  const selectedCart = cart
    .filter((c) => c.selected)
    .map((item) => {
      const product = products.find((p) => p.id === item.productId)
      return product ? { item, product } : null
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)

  if (selectedCart.length === 0) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
          <ShoppingBag className="h-8 w-8" />
        </div>
        <h1 className="mt-4 text-2xl font-extrabold text-slate-900">
          {t.checkout.emptyTitle}
        </h1>
        <p className="mt-2 text-sm text-slate-500">{t.checkout.emptyDesc}</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            to="/keranjang"
            className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
          >
            {t.checkout.openCart}
          </Link>
          <Link
            to="/katalog"
            className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-700"
          >
            {t.checkout.viewCatalog}
          </Link>
        </div>
      </main>
    )
  }

  const activeAddress: Address =
    addresses.find((a) => a.id === selectedAddressId) || addresses[0]
  const activeShipping =
    SHIPPING_OPTIONS.find((s) => s.id === selectedShippingId) || SHIPPING_OPTIONS[0]
  const activePayment =
    PAYMENT_METHODS.find((p) => p.id === selectedPaymentId) || PAYMENT_METHODS[0]

  const totalQty = selectedCart.reduce((s, e) => s + e.item.quantity, 0)
  const subtotal = selectedCart.reduce(
    (s, { item, product }) => s + product.price * item.quantity,
    0
  )

  const activeVoucher = VOUCHERS.find((v) => v.code === appliedVoucherCode)
  const voucherValid = activeVoucher && subtotal >= activeVoucher.minPurchase

  let voucherDiscount = 0
  if (voucherValid && activeVoucher) {
    if (activeVoucher.type === 'percent') {
      voucherDiscount = Math.min(
        Math.round((subtotal * activeVoucher.value) / 100),
        activeVoucher.maxDiscount ?? Infinity
      )
    } else if (activeVoucher.type === 'fixed') {
      voucherDiscount = activeVoucher.value
    }
  }

  const shippingCost = activeShipping.price
  let shippingDiscount = 0
  if (voucherValid && activeVoucher?.type === 'shipping') {
    shippingDiscount = Math.min(shippingCost, activeVoucher.value)
  } else if (subtotal >= 150000) {
    shippingDiscount = Math.min(shippingCost, 20000)
  }

  const insuranceCost = useInsurance ? 3500 : 0
  const serviceFee = 2000
  const total = Math.max(
    0,
    subtotal + shippingCost - shippingDiscount + insuranceCost + serviceFee - voucherDiscount
  )

  const codDisabled = total > 2000000

  const handleApplyVoucher = (e: FormEvent) => {
    e.preventDefault()
    const code = voucherInput.trim().toUpperCase()
    if (!code) {
      setAppliedVoucherCode('')
      return
    }
    const found = VOUCHERS.find((v) => v.code === code)
    if (!found) {
      showToast(t.toasts.voucherNotFound, 'error')
      return
    }
    setAppliedVoucherCode(found.code)
    showToast(`${found.code} ${t.toasts.voucherApplied}`)
  }

  const handleSaveNewAddress = (e: FormEvent) => {
    e.preventDefault()
    if (!newRecipient.trim() || !newStreet.trim() || !newCity.trim()) return
    const created = addAddress({
      label: newLabel || 'Alamat Baru',
      recipientName: newRecipient.trim(),
      phone: newPhone.trim() || '0812-3456-7890',
      street: newStreet.trim(),
      district: newDistrict.trim() || 'Kecamatan',
      city: newCity.trim(),
      postalCode: newPostal.trim() || '12000',
      isDefault: false,
    })
    setSelectedAddressId(created.id)
    setNewRecipient('')
    setNewPhone('')
    setNewStreet('')
    setNewDistrict('')
    setNewCity('')
    setNewPostal('')
    setIsAddressModalOpen(false)
  }

  const handlePlaceOrder = () => {
    if (activePayment.id === 'cod' && codDisabled) {
      showToast(t.toasts.codLimitError, 'error')
      return
    }
    const order = createOrder({
      address: activeAddress,
      shipping: activeShipping,
      paymentMethod: activePayment,
      subtotal,
      shippingCost,
      shippingDiscount,
      insuranceCost,
      voucherCode: voucherValid ? activeVoucher?.code : undefined,
      voucherDiscount,
      serviceFee,
      total,
    })
    navigate(`/pesanan/${order.id}`)
  }

  const paymentGroups: Array<'Virtual Account' | 'E-Wallet & QRIS' | 'COD'> = [
    'Virtual Account',
    'E-Wallet & QRIS',
    'COD',
  ]

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      {/* Stepper */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
            {t.checkout.pageTitle}
          </h1>
          <p className="text-sm text-slate-500">{t.checkout.pageSub}</p>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold">
          <Link
            to="/keranjang"
            className="flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1.5 text-emerald-800"
          >
            <Check className="h-3.5 w-3.5" />
            <span>{t.checkout.step1}</span>
          </Link>
          <span className="text-slate-300">—</span>
          <span className="flex items-center gap-1.5 rounded-full bg-emerald-600 px-3.5 py-1.5 text-white shadow-xs">
            {t.checkout.step2}
          </span>
          <span className="text-slate-300">—</span>
          <span className="rounded-full bg-slate-100 px-3 py-1.5 text-slate-400">
            {t.checkout.step3}
          </span>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left Column */}
        <div className="space-y-6 lg:col-span-8">
          {/* Shipping Address */}
          <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-emerald-600" />
                <h2 className="text-base font-extrabold text-slate-900">
                  {t.checkout.addressTitle}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsAddressModalOpen(true)}
                className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-emerald-700 hover:border-emerald-300 hover:bg-emerald-50"
              >
                {t.checkout.changeAddAddress}
              </button>
            </div>

            {activeAddress && (
              <div className="mt-4 rounded-2xl border border-emerald-200/80 bg-emerald-50/40 p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-emerald-600 px-2 py-0.5 text-[11px] font-bold text-white">
                    {activeAddress.label}
                  </span>
                  <span className="text-sm font-bold text-slate-900">
                    {activeAddress.recipientName}
                  </span>
                  <span className="text-xs text-slate-500">({activeAddress.phone})</span>
                </div>
                <p className="mt-1.5 text-sm text-slate-700">
                  {activeAddress.street}, Kec. {activeAddress.district},{' '}
                  {activeAddress.city} {activeAddress.postalCode}
                </p>
              </div>
            )}
          </section>

          {/* Items List */}
          <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6">
            <h2 className="text-base font-extrabold text-slate-900">
              {t.checkout.orderItemsTitle} ({totalQty} {t.checkout.itemsUnit})
            </h2>
            <div className="mt-4 divide-y divide-slate-100">
              {selectedCart.map(({ item, product }) => (
                <div key={item.key} className="flex gap-4 py-3.5 first:pt-0 last:pb-0">
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-slate-100">
                    <ProductImage src={product.image} alt={product.name} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                      {product.isOfficialStore && (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                      )}
                      <span>{product.storeName}</span>
                    </div>
                    <div className="mt-0.5 line-clamp-1 text-sm font-bold text-slate-900">
                      {product.name}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-500">
                      {Object.values(item.selectedVariants).join(' / ') ||
                        t.productDetail.standard}{' '}
                      • {item.quantity} × {formatRupiah(product.price)}
                    </div>
                    {item.note && (
                      <div className="mt-1 text-xs italic text-slate-500">
                        {t.checkout.noteLabel} &ldquo;{item.note}&rdquo;
                      </div>
                    )}
                  </div>
                  <div className="text-right text-sm font-extrabold text-slate-900 tabular-nums">
                    {formatRupiah(product.price * item.quantity)}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Shipping Options */}
          <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <Truck className="h-5 w-5 text-emerald-600" />
              <h2 className="text-base font-extrabold text-slate-900">
                {t.checkout.shippingTitle}
              </h2>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {SHIPPING_OPTIONS.map((opt) => {
                const active = selectedShippingId === opt.id
                const info = getShippingInfo(opt.id, opt.name, opt.eta, lang)
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedShippingId(opt.id)}
                    className={`flex flex-col rounded-2xl border p-4 text-left transition ${
                      active
                        ? 'border-emerald-600 bg-emerald-50/50 ring-1 ring-emerald-600'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-slate-900">{info.name}</span>
                    </div>
                    <span className="mt-1 text-xs text-slate-500">{info.eta}</span>
                    <span className="mt-3 text-sm font-extrabold text-emerald-700 tabular-nums">
                      {formatRupiah(opt.price)}
                    </span>
                  </button>
                )
              })}
            </div>

            <label className="mt-4 flex cursor-pointer items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={useInsurance}
                  onChange={(e) => setUseInsurance(e.target.checked)}
                  className="h-4 w-4 rounded accent-emerald-600"
                />
                <div>
                  <div className="text-xs font-bold text-slate-800">
                    {t.checkout.insuranceTitle}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {t.checkout.insuranceDesc}
                  </div>
                </div>
              </div>
              <span className="text-xs font-bold text-slate-800 tabular-nums">
                +Rp3.500
              </span>
            </label>
          </section>

          {/* Payment Method */}
          <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-emerald-600" />
              <h2 className="text-base font-extrabold text-slate-900">
                {t.checkout.paymentTitle}
              </h2>
            </div>

            <div className="mt-4 space-y-5">
              {paymentGroups.map((group) => {
                const methods = PAYMENT_METHODS.filter((m) => m.group === group)
                return (
                  <div key={group}>
                    <div className="mb-2 text-xs font-extrabold uppercase tracking-wider text-slate-400">
                      {getPaymentGroupLabel(group, lang)}
                    </div>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {methods.map((pm) => {
                        const isCod = pm.id === 'cod'
                        const disabled = isCod && codDisabled
                        const active = selectedPaymentId === pm.id
                        const info = getPaymentInfo(pm.id, pm.name, pm.description, lang)
                        return (
                          <button
                            key={pm.id}
                            type="button"
                            disabled={disabled}
                            onClick={() => setSelectedPaymentId(pm.id)}
                            className={`flex items-start gap-3 rounded-2xl border p-3.5 text-left transition ${
                              disabled
                                ? 'cursor-not-allowed border-slate-200 bg-slate-50 opacity-55'
                                : active
                                ? 'border-emerald-600 bg-emerald-50/50 ring-1 ring-emerald-600'
                                : 'border-slate-200 hover:border-slate-300'
                            }`}
                          >
                            <span className="flex h-9 w-12 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-[11px] font-extrabold text-slate-800">
                              {pm.code}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="text-sm font-bold text-slate-900">
                                {info.name}
                              </div>
                              <div className="mt-0.5 text-[11px] leading-snug text-slate-500">
                                {disabled ? t.checkout.codDisabledMsg : info.description}
                              </div>
                            </div>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        </div>

        {/* Right Sticky Summary */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 rounded-3xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
            <h2 className="text-base font-extrabold text-slate-900">
              {t.checkout.billSummaryTitle}
            </h2>

            {/* Quick Voucher */}
            <form onSubmit={handleApplyVoucher} className="mt-4 flex gap-2">
              <div className="relative flex-1">
                <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={voucherInput}
                  onChange={(e) => setVoucherInput(e.target.value.toUpperCase())}
                  placeholder={t.checkout.voucherPlaceholder}
                  className="w-full rounded-xl border border-slate-200 py-2 pl-8 pr-3 text-xs font-bold uppercase focus:border-emerald-500 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700"
              >
                {t.checkout.apply}
              </button>
            </form>

            <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>
                  {t.checkout.totalPrice} ({totalQty} {t.checkout.itemsUnit})
                </span>
                <span className="font-semibold text-slate-900 tabular-nums">
                  {formatRupiah(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>
                  {t.checkout.shippingCost} ({activeShipping.courier})
                </span>
                <span className="font-semibold text-slate-900 tabular-nums">
                  {formatRupiah(shippingCost)}
                </span>
              </div>
              {shippingDiscount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>{t.checkout.shippingDiscount}</span>
                  <span className="font-bold tabular-nums">
                    -{formatRupiah(shippingDiscount)}
                  </span>
                </div>
              )}
              {useInsurance && (
                <div className="flex justify-between text-slate-600">
                  <span>{t.checkout.insuranceCost}</span>
                  <span className="font-semibold text-slate-900 tabular-nums">
                    {formatRupiah(insuranceCost)}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-slate-600">
                <span>{t.checkout.serviceFee}</span>
                <span className="font-semibold text-slate-900 tabular-nums">
                  {formatRupiah(serviceFee)}
                </span>
              </div>
              {voucherDiscount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>
                    {t.checkout.voucherDiscount} ({activeVoucher?.code})
                  </span>
                  <span className="font-bold tabular-nums">
                    -{formatRupiah(voucherDiscount)}
                  </span>
                </div>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-4">
              <span className="text-base font-extrabold text-slate-900">
                {t.checkout.grandTotal}
              </span>
              <span className="text-2xl font-extrabold text-emerald-700 tabular-nums">
                {formatRupiah(total)}
              </span>
            </div>

            <button
              type="button"
              onClick={handlePlaceOrder}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3.5 text-sm font-bold text-white shadow-md shadow-emerald-600/20 transition hover:bg-emerald-700 active:scale-[0.99]"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>{t.checkout.payNow}</span>
            </button>

            <p className="mt-3 text-center text-[11px] text-slate-400">
              {t.checkout.termsNote}
            </p>
          </div>
        </div>
      </div>

      {/* Modal Change / Add Address */}
      {isAddressModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setIsAddressModalOpen(false)}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-[2px]"
          />
          <div className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-extrabold text-slate-900">
                {t.checkout.modalTitle}
              </h3>
              <button
                type="button"
                onClick={() => setIsAddressModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-2.5">
              {addresses.map((addr) => (
                <button
                  key={addr.id}
                  type="button"
                  onClick={() => {
                    setSelectedAddressId(addr.id)
                    setIsAddressModalOpen(false)
                  }}
                  className={`w-full rounded-2xl border p-3.5 text-left transition ${
                    activeAddress?.id === addr.id
                      ? 'border-emerald-600 bg-emerald-50/50'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-700">{addr.label}</span>
                    {addr.isDefault && (
                      <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600">
                        {t.checkout.defaultBadge}
                      </span>
                    )}
                  </div>
                  <div className="mt-1 text-sm font-bold text-slate-900">
                    {addr.recipientName} ({addr.phone})
                  </div>
                  <div className="mt-0.5 text-xs text-slate-600">
                    {addr.street}, Kec. {addr.district}, {addr.city} {addr.postalCode}
                  </div>
                </button>
              ))}
            </div>

            <form
              onSubmit={handleSaveNewAddress}
              className="mt-6 space-y-3 border-t border-slate-200 pt-5"
            >
              <div className="flex items-center gap-1.5 text-sm font-extrabold text-slate-900">
                <Plus className="h-4 w-4 text-emerald-600" />
                <span>{t.checkout.addNewAddress}</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <input
                  type="text"
                  required
                  placeholder={t.checkout.labelPlaceholder}
                  value={newLabel}
                  onChange={(e) => setNewLabel(e.target.value)}
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none"
                />
                <input
                  type="text"
                  required
                  placeholder={t.checkout.recipientPlaceholder}
                  value={newRecipient}
                  onChange={(e) => setNewRecipient(e.target.value)}
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none"
                />
              </div>
              <input
                type="text"
                required
                placeholder={t.checkout.phonePlaceholder}
                value={newPhone}
                onChange={(e) => setNewPhone(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none"
              />
              <input
                type="text"
                required
                placeholder={t.checkout.streetPlaceholder}
                value={newStreet}
                onChange={(e) => setNewStreet(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none"
              />
              <div className="grid grid-cols-3 gap-2.5">
                <input
                  type="text"
                  required
                  placeholder={t.checkout.districtPlaceholder}
                  value={newDistrict}
                  onChange={(e) => setNewDistrict(e.target.value)}
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none"
                />
                <input
                  type="text"
                  required
                  placeholder={t.checkout.cityPlaceholder}
                  value={newCity}
                  onChange={(e) => setNewCity(e.target.value)}
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none"
                />
                <input
                  type="text"
                  required
                  placeholder={t.checkout.postalPlaceholder}
                  value={newPostal}
                  onChange={(e) => setNewPostal(e.target.value)}
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-emerald-600 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
              >
                {t.checkout.saveUseAddress}
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  )
}
