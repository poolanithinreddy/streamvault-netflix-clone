import { Loader2 } from 'lucide-react'

const variants = {
  primary: 'bg-vault-red text-white hover:bg-red-700',
  secondary: 'bg-white/90 text-black hover:bg-white',
  ghost: 'bg-white/10 text-white hover:bg-white/20',
  danger: 'bg-red-950 text-red-100 hover:bg-red-900'
}

export default function Button({ children, className = '', variant = 'primary', loading = false, ...props }) {
  return (
    <button
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-2.5 font-bold transition disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" />}
      {children}
    </button>
  )
}
