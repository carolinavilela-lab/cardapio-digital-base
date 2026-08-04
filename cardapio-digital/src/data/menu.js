// Barrel — re-exports de todos os módulos de dados
export { restaurant, cashbackSlides } from './restaurant'
export { productDetails, productDetail, productVideos } from './products'
export { tabs, sections } from './sections'
export {
  CONVENIENCE_FEE, CASHBACK_BALANCE,
  deliveryOptions, bairros, ADDRESS_CITY,
  savedAddresses, onlinePayments, onDeliveryPayments, cardBrands,
} from './checkout'
export { parseBRL, formatBRL } from '../utils/currency'
export { popularProductIds, getPopularProducts } from '../utils/menu'
