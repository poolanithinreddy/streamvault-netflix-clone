import { Loader2 } from 'lucide-react'

export default function Spinner({ label = 'Loading' }) {
  return (
    <div className="flex min-h-48 items-center justify-center gap-3 text-vault-muted">
      <Loader2 className="h-6 w-6 animate-spin text-vault-red" />
      <span>{label}</span>
    </div>
  )
}
