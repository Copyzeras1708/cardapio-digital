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

/**
 * Calcula quantos minutos se passaram desde o timestamp informado.
 */
export function calcularMinutosDecorridos(isoTimestamp, agoraMs = Date.now()) {
  const inicio = new Date(isoTimestamp).getTime()
  if (Number.isNaN(inicio)) return 0
  const diffMinutos = Math.floor((agoraMs - inicio) / 60000)
  return Math.max(0, diffMinutos)
}
