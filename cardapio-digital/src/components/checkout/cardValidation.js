// Validações do cadastro de cartão (simuladas, sem chamada externa)

export const onlyDigits = (s = '') => s.replace(/\D/g, '')

export const formatCardNumber = (d) => d.replace(/(\d{4})(?=\d)/g, '$1 ')
export const formatExpiry = (d) => (d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d)
export const formatCPF = (d) =>
  d.replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2')

export const formatPhoneBR = (raw = '') => {
  const d = onlyDigits(raw)
  if (d.length < 11) return raw
  return `(${d.slice(0, 2)}) ${d.slice(2, 3)} ${d.slice(3, 7)}-${d.slice(7)}`
}

// Algoritmo de Luhn
export function isValidCardNumber(d) {
  if (d.length < 13) return false
  let sum = 0
  for (let i = 0; i < d.length; i++) {
    let n = parseInt(d[d.length - 1 - i], 10)
    if (i % 2 === 1) { n *= 2; if (n > 9) n -= 9 }
    sum += n
  }
  return sum % 10 === 0
}

export const isValidName = (s) => /^[A-Za-zÀ-ÿ']{2,}(\s+[A-Za-zÀ-ÿ']{2,})+\s*$/.test(s.trim())

// 'ok' | 'invalid' | 'expired'
export function expiryStatus(d, now = new Date()) {
  if (d.length !== 4) return 'invalid'
  const m = parseInt(d.slice(0, 2), 10)
  const y = 2000 + parseInt(d.slice(2), 10)
  if (m < 1 || m > 12) return 'invalid'
  const endOfMonth = new Date(y, m, 1)
  return endOfMonth <= now ? 'expired' : 'ok'
}

export function isValidCPF(d) {
  if (d.length !== 11 || /^(\d)\1{10}$/.test(d)) return false
  const digit = (len) => {
    let sum = 0
    for (let i = 0; i < len; i++) sum += parseInt(d[i], 10) * (len + 1 - i)
    const r = (sum * 10) % 11
    return r === 10 ? 0 : r
  }
  return digit(9) === parseInt(d[9], 10) && digit(10) === parseInt(d[10], 10)
}

export function cardBrand(d) {
  if (/^(4011|4312|4389|4514|4576|5041|5066|5067|509|6277|6362|6363|650|6516|6550)/.test(d)) return 'Elo'
  if (/^3[47]/.test(d)) return 'American Express'
  if (/^(606282|3841)/.test(d)) return 'Hipercard'
  if (/^4/.test(d)) return 'Visa'
  if (/^(5[1-5]|2[2-7])/.test(d)) return 'Mastercard'
  return 'Cartão de crédito'
}
