export const parseBRL = (s) =>
  typeof s === 'number' ? s : parseFloat(String(s).replace('.', '').replace(',', '.')) || 0

export const formatBRL = (n) => n.toFixed(2).replace('.', ',')
