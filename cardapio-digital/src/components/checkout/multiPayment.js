import { formatBRL } from '../../data/menu'

// Texto de cada parte de um pagamento combinado (Dinheiro ou Cartão)
export const partTitle = (p) => (p.method === 'dinheiro' ? 'Dinheiro' : 'Cartão')
export const partDetail = (p) =>
  p.method === 'dinheiro' ? (p.troco ? `Troco para R$ ${formatBRL(p.troco)}` : 'Sem troco') : p.brand
