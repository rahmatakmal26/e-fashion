import { useState, type FormEvent } from 'react'
import {
  ArrowUp,
  ArrowUpRight,
  BadgeCheck,
  Clock,
  Facebook,
  Instagram,
  Mail,
  Phone,
  RotateCcw,
  Send,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Twitter,
  Youtube,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import PartnerMarquee from './PartnerMarquee'

export default function Footer() {
  const { t } = useLanguage()
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  const perks = [
    { icon: Truck, title: t.footer.perkShipping, desc: t.footer.perkShippingDesc },
    { icon: RotateCcw, title: t.footer.perkReturn, desc: t.footer.perkReturnDesc },
    { icon: ShieldCheck, title: t.footer.perkSecure, desc: t.footer.perkSecureDesc },
    { icon: BadgeCheck, title: t.footer.perkOriginal, desc: t.footer.perkOriginalDesc },
  ]

  const links = [
    { to: '/katalog', label: t.footer.allProducts },
    { to: '/katalog?promo=flashsale', label: t.footer.flashSaleToday },
    { to: '/keranjang', label: t.footer.shoppingCart },
    { to: '/profil?tab=pesanan', label: t.footer.orderHistoryTrack },
    { to: '/profil?tab=wishlist', label: t.footer.myWishlist },
  ]

  const socials = [
    { icon: Instagram, label: 'Instagram' },
    { icon: Facebook, label: 'Facebook' },
    { icon: Twitter, label: 'Twitter' },
    { icon: Youtube, label: 'YouTube' },
  ]

  return (
    <footer className="relative z-10 mt-16">
      {/* Full-width right-to-left scrolling brand logos */}
      <div className="border-t border-slate-200 bg-white/95 backdrop-blur-xs">
        <PartnerMarquee />
      </div>

      <div className="relative overflow-hidden bg-emerald-900 text-emerald-50">
        {/* Decorative glows */}
        <div className="pointer-events-none absolute -left-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-48 -right-32 h-[30rem] w-[30rem] rounded-full bg-emerald-400/15 blur-3xl" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 pb-8 pt-14 sm:px-6">
          {/* Newsletter card */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-cyan-500 via-cyan-600 to-sky-700 p-6 shadow-2xl shadow-cyan-900/40 sm:p-10">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-white/20" />
            <div className="pointer-events-none absolute -right-4 -top-4 h-32 w-32 rounded-full border border-white/20" />
            <div className="pointer-events-none absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-white/10 blur-2xl" />

            <div className="relative grid items-center gap-6 lg:grid-cols-2">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white ring-1 ring-white/25">
                  <Mail className="h-3.5 w-3.5" />
                  {t.footer.newsletterEyebrow}
                </span>
                <h2 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl">
                  {t.footer.newsletterTitle}
                </h2>
                <p className="mt-2 text-sm text-cyan-50/90">{t.footer.newsletterDesc}</p>
              </div>

              <form onSubmit={handleSubscribe} className="w-full">
                <div className="flex flex-col gap-2 rounded-2xl bg-white p-1.5 shadow-lg sm:flex-row">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      setSubscribed(false)
                    }}
                    placeholder={t.footer.newsletterPlaceholder}
                    className="min-w-0 flex-1 rounded-xl bg-transparent px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-800 active:scale-[0.98]"
                  >
                    <Send className="h-4 w-4" />
                    {t.footer.newsletterButton}
                  </button>
                </div>
                {subscribed && (
                  <p className="mt-2.5 flex items-center gap-1.5 text-sm font-semibold text-white">
                    <BadgeCheck className="h-4 w-4" />
                    {t.footer.newsletterSuccess}
                  </p>
                )}
              </form>
            </div>
          </div>

          {/* Perks */}
          <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {perks.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-cyan-400/40 hover:bg-white/[0.06]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300 ring-1 ring-cyan-400/20 transition group-hover:scale-110 group-hover:bg-cyan-500/25">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-white">{title}</p>
                  <p className="text-xs text-emerald-50/75">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Main columns */}
          <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand */}
            <div className="lg:col-span-5">
              <Link to="/" className="inline-flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-sky-600 text-white shadow-lg shadow-cyan-500/30">
                  <ShoppingBag className="h-5 w-5" />
                </div>
                <span className="text-xl font-extrabold tracking-tight text-white">
                  Loka<span className="text-cyan-400">Mart</span>
                </span>
              </Link>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-emerald-50/75">
                {t.footer.brandDesc}
              </p>
              <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold text-cyan-300 ring-1 ring-cyan-400/20">
                <ShieldCheck className="h-4 w-4" />
                <span>{t.footer.securityBadge}</span>
              </div>

              <div className="mt-6">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-100/70">
                  {t.footer.followUs}
                </p>
                <div className="mt-3 flex gap-2.5">
                  {socials.map(({ icon: Icon, label }) => (
                    <a
                      key={label}
                      href="#"
                      aria-label={label}
                      onClick={(e) => e.preventDefault()}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-emerald-50 transition hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-cyan-500/15 hover:text-cyan-300"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="lg:col-span-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                {t.footer.exploreTitle}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {links.map(({ to, label }) => (
                  <li key={to}>
                    <Link
                      to={to}
                      className="group inline-flex items-center gap-1 text-emerald-50/75 transition hover:text-cyan-300"
                    >
                      <span className="h-px w-0 bg-cyan-400 transition-all duration-300 group-hover:w-3" />
                      {label}
                      <ArrowUpRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Customer care */}
            <div className="md:col-span-2 lg:col-span-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                {t.footer.csTitle}
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="flex items-center gap-3 text-emerald-50/75">
                  <Clock className="h-4 w-4 shrink-0 text-cyan-400" />
                  {t.footer.csHours}
                </li>
                <li>
                  <a
                    href="mailto:cs@lokamart.id"
                    className="flex items-center gap-3 font-semibold text-white transition hover:text-cyan-300"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-cyan-400" />
                    cs@lokamart.id
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+622150998820"
                    className="flex items-center gap-3 font-semibold text-white transition hover:text-cyan-300"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-cyan-400" />
                    (021) 5099-8820
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-emerald-100/70 sm:flex-row">
            <p>{t.footer.copyright}</p>
            <div className="flex items-center gap-4">
              <p className="hidden md:block">{t.footer.taglineRight}</p>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                aria-label={t.footer.backToTop}
                title={t.footer.backToTop}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-cyan-500 text-white shadow-lg shadow-cyan-500/30 transition hover:-translate-y-0.5 hover:bg-cyan-400"
              >
                <ArrowUp className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
