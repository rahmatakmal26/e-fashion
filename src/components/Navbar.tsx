import {
  ChevronDown,
  Copy,
  Globe,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  ShoppingCart,
  User,
  X,
} from 'lucide-react'
import { FormEvent, useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { useStore } from '../context/StoreContext'
import { CATEGORIES } from '../data/categories'
import { getCategoryDesc, getCategoryName } from '../i18n/translations'
import { formatRupiah } from '../utils/format'
import ProductImage from './ProductImage'

export default function Navbar() {
  const {
    products,
    cart,
    wishlist,
    user,
    setCartDrawerOpen,
    showToast,
  } = useStore()
  const { lang, setLang, t } = useLanguage()
  const navigate = useNavigate()

  const [searchQuery, setSearchQuery] = useState('')
  const [isSearchFocused, setIsSearchFocused] = useState(false)
  const [isCatOpen, setIsCatOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const searchContainerRef = useRef<HTMLDivElement>(null)
  const catMenuRef = useRef<HTMLDivElement>(null)

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  const suggestions =
    searchQuery.trim().length >= 2
      ? products
          .filter(
            (p) =>
              p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
              p.category.toLowerCase().includes(searchQuery.toLowerCase())
          )
          .slice(0, 5)
      : []

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setIsSearchFocused(false)
      }
      if (catMenuRef.current && !catMenuRef.current.contains(e.target as Node)) {
        setIsCatOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [])

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault()
    setIsSearchFocused(false)
    setIsMobileMenuOpen(false)
    const trimmed = searchQuery.trim()
    navigate(trimmed ? `/katalog?q=${encodeURIComponent(trimmed)}` : '/katalog')
  }

  const copyPromo = () => {
    navigator.clipboard?.writeText('LOKAMART15')
    showToast(t.nav.promoCopied)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      {/* Top utility bar */}
      <div className="bg-emerald-900 px-4 py-1.5 text-xs text-emerald-50">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <p className="flex items-center gap-2 font-medium">
            <span className="hidden rounded bg-emerald-700 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-100 sm:inline-block">
              {t.nav.promoBadge}
            </span>
            <span>{t.nav.promoText}</span>
            <button
              type="button"
              onClick={copyPromo}
              className="inline-flex items-center gap-1 rounded bg-white/15 px-2 py-0.5 font-bold text-white transition hover:bg-white/25"
            >
              <span>LOKAMART15</span>
              <Copy className="h-3 w-3" />
            </button>
          </p>
          <div className="hidden items-center gap-4 text-emerald-200 md:flex">
            <Link to="/katalog?promo=flashsale" className="hover:text-white">
              {t.nav.flashSale}
            </Link>
            <Link to="/profil?tab=pesanan" className="hover:text-white">
              {t.nav.trackOrder}
            </Link>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-2.5 px-4 sm:gap-4 sm:px-6">
        {/* Brand Logo */}
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2.5 text-slate-900"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm shadow-emerald-600/30">
            <ShoppingBag className="h-5 w-5" />
          </div>
          <div className="leading-none">
            <span className="text-lg font-extrabold tracking-tight text-slate-900">
              Loka<span className="text-emerald-600">Mart</span>
            </span>
            <span className="hidden text-[10px] font-semibold tracking-wide text-slate-400 sm:block">
              {t.nav.tagline}
            </span>
          </div>
        </Link>

        {/* Categories Dropdown (Desktop) */}
        <div ref={catMenuRef} className="relative hidden lg:block">
          <button
            type="button"
            onClick={() => setIsCatOpen((v) => !v)}
            className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-emerald-700"
          >
            <span>{t.nav.categories}</span>
            <ChevronDown
              className={`h-4 w-4 transition-transform ${
                isCatOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {isCatOpen && (
            <div className="absolute left-0 top-full mt-2 w-72 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
              <div className="mb-1 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-400">
                {t.nav.featuredCategories}
              </div>
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/katalog?kategori=${cat.id}`}
                  onClick={() => setIsCatOpen(false)}
                  className="flex flex-col rounded-xl px-3 py-2 transition hover:bg-emerald-50"
                >
                  <span className="text-sm font-semibold text-slate-800">
                    {getCategoryName(cat.id, lang)}
                  </span>
                  <span className="text-xs text-slate-500 line-clamp-1">
                    {getCategoryDesc(cat.id, lang)}
                  </span>
                </Link>
              ))}
              <div className="mt-1 border-t border-slate-100 pt-1">
                <Link
                  to="/katalog"
                  onClick={() => setIsCatOpen(false)}
                  className="block rounded-xl px-3 py-2 text-center text-xs font-bold text-emerald-600 hover:bg-emerald-50"
                >
                  {t.nav.viewAllProducts}
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Search Bar */}
        <div ref={searchContainerRef} className="relative flex-1">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setIsSearchFocused(true)}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                setIsSearchFocused(true)
              }}
              placeholder={t.nav.searchPlaceholder}
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm text-slate-800 placeholder:text-slate-400 transition focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-500/10"
            />
          </form>

          {/* Search Autocomplete */}
          {isSearchFocused && suggestions.length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
              <div className="border-b border-slate-100 px-4 py-2 text-xs font-semibold text-slate-400">
                {t.nav.quickSearchTitle}
              </div>
              {suggestions.map((p) => (
                <Link
                  key={p.id}
                  to={`/produk/${p.slug}`}
                  onClick={() => setIsSearchFocused(false)}
                  className="flex items-center gap-3 px-4 py-2.5 transition hover:bg-slate-50"
                >
                  <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-slate-100">
                    <ProductImage src={p.image} alt={p.name} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold text-slate-800">
                      {p.name}
                    </div>
                    <div className="text-xs font-bold text-emerald-600 tabular-nums">
                      {formatRupiah(p.price)}
                    </div>
                  </div>
                </Link>
              ))}
              <button
                type="button"
                onClick={handleSearchSubmit}
                className="w-full border-t border-slate-100 bg-slate-50 px-4 py-2.5 text-left text-xs font-bold text-emerald-700 hover:bg-emerald-50"
              >
                {t.nav.seeAllResultsFor} &ldquo;{searchQuery}&rdquo; →
              </button>
            </div>
          )}
        </div>

        {/* Right Action Icons */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <Link
            to="/katalog"
            className="hidden rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 md:inline-flex"
          >
            {t.nav.catalog}
          </Link>

          {/* Language Switcher Pill */}
          <div
            role="group"
            aria-label="Language switcher"
            className="hidden items-center rounded-xl border border-slate-200 bg-slate-50 p-0.5 sm:inline-flex"
          >
            <Globe className="ml-1.5 mr-1 h-3.5 w-3.5 text-slate-400" />
            <button
              type="button"
              onClick={() => setLang('id')}
              className={`rounded-lg px-2 py-1 text-[11px] font-extrabold transition ${
                lang === 'id'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`rounded-lg px-2 py-1 text-[11px] font-extrabold transition ${
                lang === 'en'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              EN
            </button>
          </div>

          {/* Wishlist */}
          <Link
            to="/profil?tab=wishlist"
            aria-label="Wishlist"
            className="relative flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 transition hover:bg-slate-100 hover:text-rose-600"
          >
            <Heart className="h-5 w-5" />
            {wishlist.length > 0 && (
              <span className="absolute right-1 top-1 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* Cart Button -> Opens Drawer */}
          <button
            type="button"
            onClick={() => setCartDrawerOpen(true)}
            aria-label={t.nav.shoppingCart}
            className="relative flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50/60 hover:text-emerald-700"
          >
            <ShoppingCart className="h-5 w-5" />
            <span className="hidden text-sm font-semibold sm:inline">{t.nav.cart}</span>
            {cartCount > 0 && (
              <span className="flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-emerald-600 px-1.5 text-[11px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>

          {/* User Profile / Login */}
          {user.isLoggedIn ? (
            <Link
              to="/profil"
              className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm font-semibold text-slate-800 transition hover:border-emerald-300 hover:bg-white sm:flex"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-600 text-xs font-bold text-white">
                {user.avatarInitials}
              </span>
              <span className="max-w-[100px] truncate">{user.name.split(' ')[0]}</span>
            </Link>
          ) : (
            <Link
              to="/masuk"
              className="hidden items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700 sm:flex"
            >
              <User className="h-4 w-4" />
              <span>{t.nav.login}</span>
            </Link>
          )}

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((v) => !v)}
            aria-label="Menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 hover:bg-slate-100 sm:hidden"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 sm:hidden">
          <div className="mb-3 flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2">
            <span className="flex items-center gap-1.5 text-xs font-bold text-slate-600">
              <Globe className="h-3.5 w-3.5" />
              <span>Bahasa / Language</span>
            </span>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setLang('id')}
                className={`rounded-lg px-2.5 py-1 text-xs font-extrabold ${
                  lang === 'id' ? 'bg-emerald-600 text-white' : 'bg-white text-slate-600'
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`rounded-lg px-2.5 py-1 text-xs font-extrabold ${
                  lang === 'en' ? 'bg-emerald-600 text-white' : 'bg-white text-slate-600'
                }`}
              >
                EN
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Link
              to="/katalog"
              onClick={() => setIsMobileMenuOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100"
            >
              {t.nav.allProducts}
            </Link>
            <Link
              to="/keranjang"
              onClick={() => setIsMobileMenuOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100"
            >
              {t.nav.shoppingCart} ({cartCount})
            </Link>
            <Link
              to={user.isLoggedIn ? '/profil' : '/masuk'}
              onClick={() => setIsMobileMenuOpen(false)}
              className="rounded-xl bg-emerald-50 px-3 py-2 text-sm font-bold text-emerald-700"
            >
              {user.isLoggedIn ? `${t.nav.myAccount} (${user.name})` : t.nav.loginRegister}
            </Link>
            <div className="mt-2 border-t border-slate-100 pt-2">
              <div className="px-3 pb-1 text-xs font-bold uppercase text-slate-400">
                {t.nav.categories}
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/katalog?kategori=${cat.id}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="rounded-lg bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700"
                  >
                    {getCategoryName(cat.id, lang)}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
