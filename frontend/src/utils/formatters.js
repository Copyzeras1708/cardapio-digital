const formatadorBRL = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

/**
 * Formata um valor numérico como moeda brasileira (R$ 0,00).
 */
export function formatarMoeda(valor) {
  const numero = Number(valor)
  if (Number.isNaN(numero)) return 'R$ 0,00'
  return formatadorBRL.format(numero)
}
