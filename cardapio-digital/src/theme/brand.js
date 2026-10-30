import { BRANDS, DEFAULT_BRAND } from './brands'

const STORAGE_KEY = 'cd:marca'

function readStored() {
  try { return sessionStorage.getItem(STORAGE_KEY) } catch { return null }
}

// ?marca= tem prioridade; depois a marca já usada na sessão, para a
// escolha sobreviver à navegação entre telas sem o parâmetro na URL.
export function resolveBrand() {
  const fromUrl = new URLSearchParams(window.location.search).get('marca')
  const brand = [fromUrl, readStored()].find(b => b && BRANDS.includes(b)) ?? DEFAULT_BRAND
  try { sessionStorage.setItem(STORAGE_KEY, brand) } catch { /* modo privado */ }
  return brand
}

export function applyBrand() {
  const brand = resolveBrand()
  document.documentElement.dataset.marca = brand
  return brand
}
