import React from 'react'
import { useLanguage } from '../context/LanguageContext'

interface BrandLogoItem {
  id: string
  name: string
  renderLogo: () => React.ReactNode
}

const PAYMENT_LOGOS: BrandLogoItem[] = [
  {
    id: 'bca',
    name: 'BCA',
    renderLogo: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 32 32" className="h-6 w-6 shrink-0" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#0060AF" />
          <path
            d="M16 6.5c-4.4 0-8 3.6-8 8v3c0 4.4 3.6 8 8 8s8-3.6 8-8v-3c0-4.4-3.6-8-8-8zm0 4.2c2.1 0 3.8 1.7 3.8 3.8v3c0 2.1-1.7 3.8-3.8 3.8s-3.8-1.7-3.8-3.8v-3c0-2.1 1.7-3.8 3.8-3.8z"
            fill="#fff"
          />
          <circle cx="16" cy="16" r="2.2" fill="#7CC4FF" />
        </svg>
        <span className="text-sm font-extrabold tracking-tight text-[#0060AF]">BCA</span>
      </div>
    ),
  },
  {
    id: 'mandiri',
    name: 'Mandiri',
    renderLogo: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 36 28" className="h-6 w-8 shrink-0" aria-hidden="true">
          <rect width="36" height="28" rx="7" fill="#003D79" />
          <path d="M5 18c7-6 18-6 26-2-6-1-17 0-26 5v-3z" fill="#FFB81C" />
          <path d="M7 13c6-4 14-4 22-1-5-1-14 0-22 3v-2z" fill="#6EC4E8" />
        </svg>
        <span className="text-sm font-extrabold tracking-tight text-[#003D79]">
          mandiri
        </span>
      </div>
    ),
  },
  {
    id: 'bni',
    name: 'BNI',
    renderLogo: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 32 32" className="h-6 w-6 shrink-0" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#005E6A" />
          <rect x="6" y="19" width="20" height="5" rx="2.5" fill="#F15A22" />
          <path d="M8 9h16v3.5H8zm0 5h12v3H8z" fill="#fff" />
        </svg>
        <span className="text-sm font-extrabold tracking-wide text-[#005E6A]">BNI</span>
      </div>
    ),
  },
  {
    id: 'bri',
    name: 'BRI',
    renderLogo: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 32 32" className="h-6 w-6 shrink-0" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#00529C" />
          <path
            d="M8 10h9.5c2.2 0 3.8 1.2 3.8 3.2 0 1.4-.8 2.4-2 2.8 1.5.4 2.5 1.5 2.5 3.1 0 2.2-1.8 3.6-4.2 3.6H8V10zm3.4 2.6v2.5h5c1 0 1.6-.5 1.6-1.25s-.6-1.25-1.6-1.25h-5zm0 4.9v2.7h5.3c1.1 0 1.7-.55 1.7-1.35s-.6-1.35-1.7-1.35h-5.3z"
            fill="#fff"
          />
          <circle cx="24.5" cy="10.5" r="2.2" fill="#F37021" />
        </svg>
        <span className="text-sm font-extrabold tracking-wide text-[#00529C]">BRI</span>
      </div>
    ),
  },
  {
    id: 'qris',
    name: 'QRIS',
    renderLogo: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 32 32" className="h-6 w-6 shrink-0" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#0F172A" />
          <rect x="6" y="6" width="8" height="8" rx="1.5" fill="none" stroke="#fff" strokeWidth="2.2" />
          <rect x="9" y="9" width="2" height="2" fill="#fff" />
          <rect x="18" y="6" width="8" height="8" rx="1.5" fill="none" stroke="#fff" strokeWidth="2.2" />
          <rect x="21" y="9" width="2" height="2" fill="#DC2626" />
          <rect x="6" y="18" width="8" height="8" rx="1.5" fill="none" stroke="#fff" strokeWidth="2.2" />
          <rect x="9" y="21" width="2" height="2" fill="#fff" />
          <path d="M18 18h3v3h-3zm5 0h3v8h-3zm-5 5h3v3h-3z" fill="#fff" />
        </svg>
        <span className="text-sm font-black tracking-wider text-slate-900">
          QR<span className="text-red-600">IS</span>
        </span>
      </div>
    ),
  },
  {
    id: 'gopay',
    name: 'GoPay',
    renderLogo: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 32 32" className="h-6 w-6 shrink-0" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#00AED6" />
          <rect x="7" y="10" width="18" height="12" rx="3" fill="#fff" />
          <circle cx="20.5" cy="16" r="2.2" fill="#00AED6" />
        </svg>
        <span className="text-sm font-extrabold tracking-tight text-[#0094B8]">
          gopay
        </span>
      </div>
    ),
  },
  {
    id: 'ovo',
    name: 'OVO',
    renderLogo: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 32 32" className="h-6 w-6 shrink-0" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#4C3494" />
          <circle cx="16" cy="16" r="7" fill="none" stroke="#fff" strokeWidth="3.5" />
        </svg>
        <span className="text-sm font-black tracking-widest text-[#4C3494]">OVO</span>
      </div>
    ),
  },
  {
    id: 'dana',
    name: 'DANA',
    renderLogo: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 32 32" className="h-6 w-6 shrink-0" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#118EEA" />
          <path
            d="M7 13c3-2 6-2 9 0s6 2 9 0v6c-3 2-6 2-9 0s-6-2-9 0v-6z"
            fill="#fff"
          />
        </svg>
        <span className="text-sm font-extrabold tracking-wide text-[#118EEA]">
          DANA
        </span>
      </div>
    ),
  },
]

const COURIER_LOGOS: BrandLogoItem[] = [
  {
    id: 'jne',
    name: 'JNE',
    renderLogo: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 32 32" className="h-6 w-6 shrink-0" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#002F6C" />
          <path d="M5 18l8-7h14l-7 7H5z" fill="#E31837" />
          <path d="M9 22h14l3-3H12l-3 3z" fill="#fff" />
        </svg>
        <span className="text-sm font-black italic tracking-wide text-[#002F6C]">
          JNE
        </span>
      </div>
    ),
  },
  {
    id: 'jnt',
    name: 'J&T Express',
    renderLogo: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 32 32" className="h-6 w-6 shrink-0" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#E60012" />
          <path d="M7 12h18l-2 4H10l-3-4zm3 6h13l-2 4H8l2-4z" fill="#fff" />
        </svg>
        <span className="text-sm font-extrabold tracking-tight text-[#E60012]">
          J&amp;T <span className="font-bold text-slate-700">EXPRESS</span>
        </span>
      </div>
    ),
  },
  {
    id: 'sicepat',
    name: 'SiCepat',
    renderLogo: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 32 32" className="h-6 w-6 shrink-0" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#D71920" />
          <path d="M18 6l-9 11h6l-2 9 10-12h-6l1-8z" fill="#fff" />
        </svg>
        <span className="text-sm font-extrabold tracking-tight text-[#D71920]">
          SiCepat
        </span>
      </div>
    ),
  },
  {
    id: 'gosend',
    name: 'GoSend',
    renderLogo: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 32 32" className="h-6 w-6 shrink-0" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#00AA13" />
          <path
            d="M16 8l8 4.2v7.6L16 24l-8-4.2v-7.6L16 8z"
            fill="none"
            stroke="#fff"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M16 16l8-3.8M16 16v8M16 16l-8-3.8" stroke="#fff" strokeWidth="1.8" />
        </svg>
        <span className="text-sm font-extrabold tracking-tight text-[#00AA13]">
          GoSend
        </span>
      </div>
    ),
  },
  {
    id: 'grabexpress',
    name: 'GrabExpress',
    renderLogo: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 32 32" className="h-6 w-6 shrink-0" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#00B14F" />
          <path
            d="M6 17h13l2-5h4l2 5v4H6v-4z"
            fill="#fff"
          />
          <circle cx="11" cy="22.5" r="2.2" fill="#005A2B" />
          <circle cx="22.5" cy="22.5" r="2.2" fill="#005A2B" />
        </svg>
        <span className="text-sm font-extrabold tracking-tight text-[#00B14F]">
          Grab<span className="text-slate-800">Express</span>
        </span>
      </div>
    ),
  },
]

interface MarqueeRowProps {
  label: string
  items: BrandLogoItem[]
  fast?: boolean
}

function MarqueeRow({ label, items, fast = false }: MarqueeRowProps) {
  // Repeat each half enough times so even ultrawide screens (2560px) never show a gap
  const halfSet = [...items, ...items]

  return (
    <div>
      <div className="mx-auto mb-3.5 max-w-7xl px-4 text-center sm:px-6">
        <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-slate-500">
          {label}
        </span>
      </div>

      <div className="marquee-wrapper relative w-full overflow-hidden">
        {/* Left & Right edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-slate-50 to-transparent sm:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-slate-50 to-transparent sm:w-24" />

        <div className={`marquee-track ${fast ? 'marquee-track-fast' : ''}`}>
          {[0, 1].map((copyIdx) => (
            <div key={copyIdx} className="flex shrink-0 items-center gap-4 pr-4">
              {halfSet.map((brand, idx) => (
                <div
                  key={`${brand.id}-${copyIdx}-${idx}`}
                  title={brand.name}
                  className="flex h-14 shrink-0 items-center justify-center rounded-2xl border border-slate-200/90 bg-white px-5 shadow-xs transition hover:border-emerald-300 hover:shadow-md"
                >
                  {brand.renderLogo()}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function PartnerMarquee() {
  const { t } = useLanguage()

  return (
    <section
      aria-label={t.marquee.ariaLabel}
      className="border-b border-slate-200/80 bg-slate-50/80 py-8"
    >
      <div className="space-y-7">
        <MarqueeRow label={t.marquee.paymentTitle} items={PAYMENT_LOGOS} />
        <MarqueeRow label={t.marquee.shippingTitle} items={COURIER_LOGOS} fast />
      </div>
    </section>
  )
}
