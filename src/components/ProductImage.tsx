import { Package } from 'lucide-react'
import { useEffect, useState } from 'react'

interface ProductImageProps {
  src: string
  alt: string
  className?: string
  bgTint?: string
}

function resolveAssetUrl(src: string): string {
  if (!src) return ''
  if (/^(https?:|data:|blob:|\/\/)/i.test(src)) return src

  const rawBase = import.meta.env.BASE_URL || '/'
  const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`

  if (base !== '/' && src.startsWith(base)) return src

  return `${base}${src.replace(/^\/+/, '')}`
}

export default function ProductImage({
  src,
  alt,
  className = '',
  bgTint,
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false)
  const resolvedSrc = resolveAssetUrl(src)

  useEffect(() => {
    setHasError(false)
  }, [resolvedSrc])

  if (hasError || !resolvedSrc) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-emerald-50 text-slate-400 ${className}`}
      >
        <Package className="h-10 w-10 text-emerald-500/70" strokeWidth={1.5} />
        <span className="mt-2 px-3 text-center text-xs font-medium text-slate-500 line-clamp-2">
          {alt}
        </span>
      </div>
    )
  }

  return (
    <div
      className="relative h-full w-full overflow-hidden bg-slate-50"
      style={bgTint ? { backgroundColor: bgTint } : undefined}
    >
      <img
        src={resolvedSrc}
        alt={alt}
        loading="lazy"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover object-center transition-transform duration-300 ${className}`}
      />
    </div>
  )
}
