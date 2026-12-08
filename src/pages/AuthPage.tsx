import { ArrowRight, ShieldCheck, ShoppingBag, Sparkles } from 'lucide-react'
import { FormEvent, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { useStore } from '../context/StoreContext'

export default function AuthPage() {
  const { loginDemo, loginWithCredentials } = useStore()
  const { t } = useLanguage()
  const navigate = useNavigate()

  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    const displayName = mode === 'register' ? name : email.split('@')[0]
    loginWithCredentials(displayName, email)
    navigate('/')
  }

  const handleQuickDemo = () => {
    loginDemo()
    navigate('/')
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl lg:grid-cols-12">
        {/* Left Promo Panel */}
        <div className="flex flex-col justify-between bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-700 p-8 text-white lg:col-span-5">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                <ShoppingBag className="h-5 w-5" />
              </div>
              <span className="text-xl font-extrabold tracking-tight">LokaMart</span>
            </div>
            <h1 className="mt-8 text-2xl font-extrabold leading-snug">
              {t.auth.promoHeadline}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-emerald-100">
              {t.auth.promoDesc}
            </p>
          </div>

          <div className="mt-8 rounded-2xl border border-white/15 bg-white/10 p-4 text-xs text-emerald-50">
            <div className="flex items-center gap-2 font-bold">
              <ShieldCheck className="h-4 w-4 text-emerald-300" />
              <span>{t.auth.demoBoxTitle}</span>
            </div>
            <p className="mt-1 text-emerald-100/90">{t.auth.demoBoxDesc}</p>
          </div>
        </div>

        {/* Right Form */}
        <div className="p-8 sm:p-10 lg:col-span-7">
          <div className="flex gap-2 rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`flex-1 rounded-lg py-2 text-sm font-bold transition ${
                mode === 'login' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'
              }`}
            >
              {t.auth.tabLogin}
            </button>
            <button
              type="button"
              onClick={() => setMode('register')}
              className={`flex-1 rounded-lg py-2 text-sm font-bold transition ${
                mode === 'register' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'
              }`}
            >
              {t.auth.tabRegister}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {mode === 'register' && (
              <div>
                <label className="text-xs font-bold text-slate-600">
                  {t.auth.fullName}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.auth.fullNamePlaceholder}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
                />
              </div>
            )}

            <div>
              <label className="text-xs font-bold text-slate-600">{t.auth.email}</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.auth.emailPlaceholder}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-600">
                {t.auth.password}
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t.auth.passwordPlaceholder}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white shadow-sm hover:bg-emerald-700"
            >
              <span>
                {mode === 'login' ? t.auth.submitLogin : t.auth.submitRegister}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-xs font-semibold text-slate-400">
              {t.auth.orDivider}
            </span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          <button
            type="button"
            onClick={handleQuickDemo}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-600/30 bg-emerald-50 py-3 text-sm font-bold text-emerald-800 transition hover:bg-emerald-100"
          >
            <Sparkles className="h-4 w-4 text-emerald-600" />
            <span>{t.auth.quickDemoBtn}</span>
          </button>
        </div>
      </div>
    </main>
  )
}
