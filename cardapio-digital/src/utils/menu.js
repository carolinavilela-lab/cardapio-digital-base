import { sections } from '../data/menu'

export const popularProductIds = ['coca-cola', 'batata-single', 'sprite', 'fanta']

export const getPopularProducts = () => {
  const all = sections.flatMap((s) => s.products)
  return popularProductIds.map((id) => all.find((p) => p.id === id)).filter(Boolean)
}
