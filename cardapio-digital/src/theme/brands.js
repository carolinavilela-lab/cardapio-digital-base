// Marcas disponíveis no protótipo. Cada id precisa de um bloco
// [data-marca="<id>"] em tokens.css (a padrão usa só o :root).
export const DEFAULT_BRAND = 'fast-burguer'
export const BRANDS = [DEFAULT_BRAND, 'demo']

// Referência a um token para usar em style={{ ... }} ou em dados.
export const color = (name, alpha) =>
  alpha == null ? `rgb(var(--color-${name}))` : `rgb(var(--color-${name}) / ${alpha})`
