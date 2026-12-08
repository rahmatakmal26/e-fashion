import { RotateCcw, ShieldCheck, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { useStore } from '../context/StoreContext'
import PartnerMarquee from './PartnerMarquee'

export default function Footer() {
  const { resetDemoData } = useStore()
  const { t } = useLanguage()

  return (
    <footer className="relative z-10 mt-16 border-t border-slate-200 bg-white/95 backdrop-blur-xs">
      {/* Full-width right-to-left scrolling brand logos */}
      <PartnerMarquee />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white">
                <ShoppingBag className="h-5 w-5" />
              </div>
              <span className="text-lg font-extrabold tracking-tight text-slate-900">
                Loka<span className="text-emerald-600">Mart</span>
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              {t.footer.brandDesc}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              <span>{t.footer.securityBadge}</span>
            </div>
          </div>

          {/* Navigasi */}
          <div>
            <h3 className="text-sm font-bold text-slate-900">{t.footer.exploreTitle}</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link to="/katalog" className="hover:text-emerald-600">
                  {t.footer.allProducts}
                </Link>
              </li>
              <li>
                <Link to="/katalog?promo=flashsale" className="hover:text-emerald-600">
                  {t.footer.flashSaleToday}
                </Link>
              </li>
              <li>
                <Link to="/keranjang" className="hover:text-emerald-600">
                  {t.footer.shoppingCart}
                </Link>
              </li>
              <li>
                <Link to="/profil?tab=pesanan" className="hover:text-emerald-600">
                  {t.footer.orderHistoryTrack}
                </Link>
              </li>
              <li>
                <Link to="/profil?tab=wishlist" className="hover:text-emerald-600">
                  {t.footer.myWishlist}
                </Link>
              </li>
            </ul>
          </div>

          {/* Bantuan & Demo */}
          <div>
            <h3 className="text-sm font-bold text-slate-900">{t.footer.csTitle}</h3>
            <p className="mt-3 text-sm text-slate-600">{t.footer.csHours}</p>
            <p className="mt-1 text-sm font-semibold text-slate-800">
              cs@lokamart.id • (021) 5099-8820
            </p>
            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <p className="text-xs font-medium text-slate-600">{t.footer.demoPrompt}</p>
              <button
                type="button"
                onClick={resetDemoData}
                className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:border-emerald-400 hover:text-emerald-700"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{t.footer.resetDemo}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>{t.footer.copyright}</p>
          <p>{t.footer.taglineRight}</p>
        </div>
      </div>
    </footer>
  )
}
