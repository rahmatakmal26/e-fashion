import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Heart,
  LogOut,
  MapPin,
  Package,
  Plus,
  RotateCcw,
  ShoppingBag,
  User,
} from 'lucide-react'
import { FormEvent, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import ProductImage from '../components/ProductImage'
import { useLanguage } from '../context/LanguageContext'
import { useStore } from '../context/StoreContext'
import { getOrderStatusLabel, getPaymentInfo, getShippingInfo } from '../i18n/translations'
import { OrderStatus } from '../types'
import { formatRupiah } from '../utils/format'

type ProfileTab = 'pesanan' | 'wishlist' | 'alamat' | 'biodata'

export default function ProfilePage() {
  const {
    user,
    orders,
    wishlist,
    products,
    addresses,
    advanceOrderStatus,
    reorderItems,
    addAddress,
    setDefaultAddress,
    updateProfile,
    logout,
    resetDemoData,
  } = useStore()
  const { lang, t } = useLanguage()
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()

  const activeTab = (searchParams.get('tab') as ProfileTab) || 'pesanan'
  const [statusFilter, setStatusFilter] = useState<'Semua' | OrderStatus>('Semua')
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(
    orders[0]?.id || null
  )

  // Profile form state
  const [nameInput, setNameInput] = useState(user.name)
  const [emailInput, setEmailInput] = useState(user.email)
  const [phoneInput, setPhoneInput] = useState(user.phone)

  // New Address form
  const [showAddrForm, setShowAddrForm] = useState(false)
  const [addrLabel, setAddrLabel] = useState('Kantor')
  const [addrRecipient, setAddrRecipient] = useState(user.name)
  const [addrPhone, setAddrPhone] = useState(user.phone)
  const [addrStreet, setAddrStreet] = useState('')
  const [addrDistrict, setAddrDistrict] = useState('')
  const [addrCity, setAddrCity] = useState('')
  const [addrPostal, setAddrPostal] = useState('')

  if (!user.isLoggedIn) {
    return (
      <main className="mx-auto max-w-xl px-4 py-16 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
          <User className="h-8 w-8" />
        </div>
        <h1 className="mt-4 text-2xl font-extrabold text-slate-900">
          {t.profile.loggedOutTitle}
        </h1>
        <p className="mt-2 text-sm text-slate-500">{t.profile.loggedOutDesc}</p>
        <Link
          to="/masuk"
          className="mt-6 inline-flex rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-700"
        >
          {t.profile.loginRegisterBtn}
        </Link>
      </main>
    )
  }

  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id))
  const filteredOrders =
    statusFilter === 'Semua' ? orders : orders.filter((o) => o.status === statusFilter)

  const setTab = (tab: ProfileTab) => {
    setSearchParams({ tab })
  }

  const statusBadgeClass = (status: OrderStatus) => {
    if (status === 'Menunggu Pembayaran') return 'bg-amber-100 text-amber-800'
    if (status === 'Diproses') return 'bg-sky-100 text-sky-800'
    if (status === 'Dikirim') return 'bg-indigo-100 text-indigo-800'
    return 'bg-emerald-100 text-emerald-800'
  }

  const handleProfileSave = (e: FormEvent) => {
    e.preventDefault()
    updateProfile({ name: nameInput, email: emailInput, phone: phoneInput })
  }

  const handleAddAddress = (e: FormEvent) => {
    e.preventDefault()
    if (!addrStreet.trim() || !addrCity.trim()) return
    addAddress({
      label: addrLabel,
      recipientName: addrRecipient,
      phone: addrPhone,
      street: addrStreet,
      district: addrDistrict || 'Kecamatan',
      city: addrCity,
      postalCode: addrPostal || '12000',
      isDefault: false,
    })
    setAddrStreet('')
    setAddrDistrict('')
    setAddrCity('')
    setAddrPostal('')
    setShowAddrForm(false)
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left Sidebar */}
        <aside className="lg:col-span-3">
          <div className="rounded-3xl border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-base font-extrabold text-white">
                {user.avatarInitials}
              </div>
              <div className="min-w-0">
                <div className="truncate text-sm font-extrabold text-slate-900">
                  {user.name}
                </div>
                <div className="truncate text-xs text-slate-500">{user.email}</div>
              </div>
            </div>

            <nav className="mt-4 space-y-1">
              {[
                {
                  id: 'pesanan',
                  label: t.profile.tabOrders,
                  icon: Package,
                  badge: orders.length,
                },
                {
                  id: 'wishlist',
                  label: t.profile.tabWishlist,
                  icon: Heart,
                  badge: wishlistedProducts.length,
                },
                {
                  id: 'alamat',
                  label: t.profile.tabAddresses,
                  icon: MapPin,
                  badge: addresses.length,
                },
                { id: 'biodata', label: t.profile.tabProfile, icon: User },
              ].map((item) => {
                const active = activeTab === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id as ProfileTab)}
                    className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-bold transition ${
                      active
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <item.icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </span>
                    {typeof item.badge === 'number' && (
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600">
                        {item.badge}
                      </span>
                    )}
                  </button>
                )
              })}
            </nav>

            <div className="mt-5 space-y-2 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={resetDemoData}
                className="flex w-full items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50"
              >
                <RotateCcw className="h-4 w-4" />
                <span>{t.profile.resetDemo}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  logout()
                  navigate('/masuk')
                }}
                className="flex w-full items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50"
              >
                <LogOut className="h-4 w-4" />
                <span>{t.profile.logout}</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Right Content */}
        <div className="lg:col-span-9">
          {/* ORDERS TAB */}
          {activeTab === 'pesanan' && (
            <section className="space-y-5">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <h1 className="text-xl font-extrabold text-slate-900">
                  {t.profile.ordersTitle}
                </h1>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      'Semua',
                      'Menunggu Pembayaran',
                      'Diproses',
                      'Dikirim',
                      'Selesai',
                    ] as const
                  ).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStatusFilter(st)}
                      className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                        statusFilter === st
                          ? 'bg-emerald-600 text-white'
                          : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {st === 'Semua' ? t.profile.filterAll : getOrderStatusLabel(st, lang)}
                    </button>
                  ))}
                </div>
              </div>

              {filteredOrders.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
                  <ShoppingBag className="mx-auto h-10 w-10 text-slate-300" />
                  <p className="mt-3 text-sm font-semibold text-slate-600">
                    {t.profile.noOrdersWithStatus} &ldquo;
                    {statusFilter === 'Semua'
                      ? t.profile.filterAll
                      : getOrderStatusLabel(statusFilter, lang)}
                    &rdquo;.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredOrders.map((order) => {
                    const isExpanded = expandedOrderId === order.id
                    const shippingInfo = getShippingInfo(
                      order.shipping.id,
                      order.shipping.name,
                      order.shipping.eta,
                      lang
                    )
                    const paymentInfo = getPaymentInfo(
                      order.paymentMethod.id,
                      order.paymentMethod.name,
                      order.paymentMethod.description,
                      lang
                    )
                    return (
                      <div
                        key={order.id}
                        className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3.5">
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="font-extrabold text-slate-900">
                              {order.invoiceNumber}
                            </span>
                            <span className="text-slate-300">•</span>
                            <span className="text-slate-500">{order.createdAt}</span>
                          </div>
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-extrabold ${statusBadgeClass(
                              order.status
                            )}`}
                          >
                            {getOrderStatusLabel(order.status, lang)}
                          </span>
                        </div>

                        {/* Items */}
                        <div className="mt-4 space-y-3">
                          {order.items.map((item, idx) => (
                            <div key={idx} className="flex items-center gap-3.5">
                              <Link
                                to={`/produk/${item.slug}`}
                                className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-slate-100"
                              >
                                <ProductImage src={item.image} alt={item.name} />
                              </Link>
                              <div className="min-w-0 flex-1">
                                <Link
                                  to={`/produk/${item.slug}`}
                                  className="line-clamp-1 text-sm font-bold text-slate-900 hover:text-emerald-700"
                                >
                                  {item.name}
                                </Link>
                                <div className="text-xs text-slate-500">
                                  {item.quantity} {t.profile.itemsWord} ×{' '}
                                  {formatRupiah(item.price)}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Footer Actions */}
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                          <div>
                            <div className="text-xs text-slate-500">
                              {t.profile.totalSpent}
                            </div>
                            <div className="text-base font-extrabold text-slate-900 tabular-nums">
                              {formatRupiah(order.total)}
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedOrderId(isExpanded ? null : order.id)
                              }
                              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
                            >
                              <span>{t.profile.trackDetail}</span>
                              {isExpanded ? (
                                <ChevronUp className="h-3.5 w-3.5" />
                              ) : (
                                <ChevronDown className="h-3.5 w-3.5" />
                              )}
                            </button>

                            {order.status === 'Menunggu Pembayaran' && (
                              <Link
                                to={`/pesanan/${order.id}`}
                                className="rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-bold text-white hover:bg-amber-600"
                              >
                                {t.profile.payNow}
                              </Link>
                            )}

                            {order.status === 'Diproses' && (
                              <button
                                type="button"
                                onClick={() => advanceOrderStatus(order.id, 'Dikirim')}
                                className="rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                              >
                                {t.profile.simulateShipped}
                              </button>
                            )}

                            {order.status === 'Dikirim' && (
                              <button
                                type="button"
                                onClick={() => advanceOrderStatus(order.id, 'Selesai')}
                                className="rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                              >
                                {t.profile.orderReceived}
                              </button>
                            )}

                            {order.status === 'Selesai' && (
                              <button
                                type="button"
                                onClick={() => reorderItems(order)}
                                className="rounded-xl border border-emerald-600 px-3.5 py-2 text-xs font-bold text-emerald-700 hover:bg-emerald-50"
                              >
                                {t.profile.buyAgain}
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Expandable Tracking */}
                        {isExpanded && (
                          <div className="mt-4 rounded-2xl bg-slate-50 p-4">
                            <div className="mb-3 flex flex-wrap justify-between gap-2 text-xs text-slate-600">
                              <span>
                                {t.profile.courierLabel}{' '}
                                <strong>{shippingInfo.name}</strong>
                              </span>
                              <span>
                                {t.profile.paymentLabel}{' '}
                                <strong>{paymentInfo.name}</strong>
                              </span>
                            </div>
                            <div className="space-y-2.5">
                              {order.trackingSteps.map((step, i) => (
                                <div key={i} className="flex items-start gap-2.5 text-xs">
                                  <CheckCircle2
                                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                                      step.completed ? 'text-emerald-600' : 'text-slate-300'
                                    }`}
                                  />
                                  <div>
                                    <span
                                      className={`font-semibold ${
                                        step.completed ? 'text-slate-800' : 'text-slate-400'
                                      }`}
                                    >
                                      {step.title}
                                    </span>
                                    <span className="ml-2 text-slate-400">({step.time})</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </section>
          )}

          {/* WISHLIST TAB */}
          {activeTab === 'wishlist' && (
            <section>
              <h1 className="mb-5 text-xl font-extrabold text-slate-900">
                {t.profile.wishlistTitle} ({wishlistedProducts.length})
              </h1>
              {wishlistedProducts.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
                  <Heart className="mx-auto h-10 w-10 text-slate-300" />
                  <p className="mt-3 text-sm text-slate-600">{t.profile.wishlistEmpty}</p>
                  <Link
                    to="/katalog"
                    className="mt-4 inline-flex rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white"
                  >
                    {t.profile.findProducts}
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {wishlistedProducts.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              )}
            </section>
          )}

          {/* ADDRESSES TAB */}
          {activeTab === 'alamat' && (
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h1 className="text-xl font-extrabold text-slate-900">
                  {t.profile.addressesTitle}
                </h1>
                <button
                  type="button"
                  onClick={() => setShowAddrForm((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  <Plus className="h-4 w-4" />
                  <span>{t.profile.addAddress}</span>
                </button>
              </div>

              {showAddrForm && (
                <form
                  onSubmit={handleAddAddress}
                  className="space-y-3 rounded-3xl border border-emerald-200 bg-white p-5"
                >
                  <div className="grid gap-3 sm:grid-cols-3">
                    <input
                      type="text"
                      required
                      placeholder={t.checkout.labelPlaceholder}
                      value={addrLabel}
                      onChange={(e) => setAddrLabel(e.target.value)}
                      className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      required
                      placeholder={t.checkout.recipientPlaceholder}
                      value={addrRecipient}
                      onChange={(e) => setAddrRecipient(e.target.value)}
                      className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      required
                      placeholder={t.checkout.phonePlaceholder}
                      value={addrPhone}
                      onChange={(e) => setAddrPhone(e.target.value)}
                      className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                    />
                  </div>
                  <input
                    type="text"
                    required
                    placeholder={t.checkout.streetPlaceholder}
                    value={addrStreet}
                    onChange={(e) => setAddrStreet(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                  <div className="grid gap-3 sm:grid-cols-3">
                    <input
                      type="text"
                      required
                      placeholder={t.checkout.districtPlaceholder}
                      value={addrDistrict}
                      onChange={(e) => setAddrDistrict(e.target.value)}
                      className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      required
                      placeholder={t.checkout.cityPlaceholder}
                      value={addrCity}
                      onChange={(e) => setAddrCity(e.target.value)}
                      className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      required
                      placeholder={t.checkout.postalPlaceholder}
                      value={addrPostal}
                      onChange={(e) => setAddrPostal(e.target.value)}
                      className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white"
                  >
                    {t.profile.saveAddress}
                  </button>
                </form>
              )}

              <div className="space-y-3">
                {addresses.map((addr) => (
                  <div
                    key={addr.id}
                    className={`flex flex-col justify-between gap-4 rounded-3xl border bg-white p-5 sm:flex-row sm:items-center ${
                      addr.isDefault
                        ? 'border-emerald-500 ring-1 ring-emerald-500/20'
                        : 'border-slate-200'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-700">
                          {addr.label}
                        </span>
                        {addr.isDefault && (
                          <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-700">
                            {t.profile.defaultAddressBadge}
                          </span>
                        )}
                      </div>
                      <div className="mt-1.5 text-sm font-bold text-slate-900">
                        {addr.recipientName} • {addr.phone}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-600">
                        {addr.street}, Kec. {addr.district}, {addr.city} {addr.postalCode}
                      </div>
                    </div>

                    {!addr.isDefault && (
                      <button
                        type="button"
                        onClick={() => setDefaultAddress(addr.id)}
                        className="shrink-0 rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 hover:border-emerald-400 hover:text-emerald-700"
                      >
                        {t.profile.setAsDefault}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* PROFILE DETAILS TAB */}
          {activeTab === 'biodata' && (
            <section className="rounded-3xl border border-slate-200 bg-white p-6">
              <h1 className="text-xl font-extrabold text-slate-900">
                {t.profile.profileTitle}
              </h1>
              <form onSubmit={handleProfileSave} className="mt-5 max-w-lg space-y-4">
                <div>
                  <label className="text-xs font-bold text-slate-600">
                    {t.profile.fullName}
                  </label>
                  <input
                    type="text"
                    required
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-600">
                    {t.profile.email}
                  </label>
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-600">
                    {t.profile.phone}
                  </label>
                  <input
                    type="text"
                    required
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
                >
                  {t.profile.saveChanges}
                </button>
              </form>
            </section>
          )}
        </div>
      </div>
    </main>
  )
}
