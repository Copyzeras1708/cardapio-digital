const VARIANTES = {
  amber: 'bg-amber-100 text-amber-800',
  emerald: 'bg-emerald-100 text-emerald-800',
  rose: 'bg-rose-100 text-rose-800',
  zinc: 'bg-zinc-100 text-zinc-700',
}

/**
 * Pílula colorida reutilizável para categorias, status e perfis.
 */
export function Badge({ children, variante = 'zinc', className = '' }) {
  const cor = VARIANTES[variante] || VARIANTES.zinc

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${cor} ${className}`}
    >
      {children}
    </span>
  )
}
