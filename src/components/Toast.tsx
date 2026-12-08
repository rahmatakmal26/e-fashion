import { AlertCircle, CheckCircle2, Info } from 'lucide-react'
import { useStore } from '../context/StoreContext'

export default function Toast() {
  const { toast } = useStore()
  if (!toast) return null

  const iconMap = {
    success: <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />,
    info: <Info className="h-5 w-5 shrink-0 text-sky-400" />,
    error: <AlertCircle className="h-5 w-5 shrink-0 text-rose-400" />,
  }

  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-[100] flex max-w-sm items-center gap-3 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-xl ring-1 ring-white/10">
      {iconMap[toast.type]}
      <span className="leading-snug">{toast.message}</span>
    </div>
  )
}
