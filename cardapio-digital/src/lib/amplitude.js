import * as amplitude from '@amplitude/analytics-browser'
import { sessionReplayPlugin } from '@amplitude/plugin-session-replay-browser'

// ─── Eventos oficiais (fonte: Amplitude dashboard export) ─────────────────────
export const EVENTS = {
  // Abertura do cardápio
  INITSCREEN_OPEN: 'webview_initscreen_open',

  // Produto
  PRODUCT_VIEW: 'webview_product',
  PRODUCT_SELECTION: 'webview_product_selection',
  PRODUCT_ADDED_MODAL: 'webview_product_added_modal',
  ADD_PRODUCT_TO_CART: 'click_add_product_to_cart',

  // Carrinho
  CART_OPEN: 'webview_cart_open',
  CART_ITEM_DELETE: 'delete_cart_item',
  CART_ALL_ITEMS_DELETE: 'delete_cart_all_items',
  OPEN_CART: 'click_open_cart',
  ADD_MORE_PRODUCTS: 'click_add_more_products',

  // Identificação / identity
  IDENTITY_FORM: 'webview_identity_form',
  IDENTITY_CONFIRM_MODAL: 'webview_identity_confirm_modal',
  IDENTITY_CONFIRM_MODAL_BUTTON: 'click_identity_confirm_modal_button',

  // Checkout
  ORDER_CHECKOUT: 'webview_order_checkout',
  DELIVERY_MODE_OPTION: 'callback_delivery_mode_option',
  CLICK_DELIVERY_MODE_OPTION: 'click_delivery_mode_option',
  PAYMENT_METHOD_OPTION: 'click_payment_method_option',
  CHANGE_PAYMENT_METHOD: 'click_change_payment_method',
  CLICK_PAYMENT_METHODS_TAB: 'click_payment_methods_tab',

  // Endereço
  NEW_ORDER_ADDRESS: 'webview_new_order_address',
  SAVE_NEW_ORDER_ADDRESS: 'callback_save_new_order_address',
  CLICK_SAVE_NEW_ADDRESS: 'click_save_new_order_address',

  // Pagamento Pix
  PIX_PAYMENT: 'webview_pix_payment',
  COPY_PIX_KEY: 'click_copy_pix_key',
  RENEW_PIX_KEY: 'click_renew_pix_key',
  PIX_KEY_EXPIRED: 'pix_key_expired_cd',

  // Pagamento NuPay
  NUPAY_CPF_AUTOFILLED: 'nupay_cpf_autofilled',
  NUPAY_CPF_SAVED: 'nupay_cpf_saved',
  NUPAY_URL_EXPIRED: 'nupay_url_expired_cd',

  // Pagamento digital wallet (GPay, ApplePay)
  DIGITAL_WALLET_PAYMENT: 'webview_digital_wallet_payment',
  PAY_WITH_DIGITAL_WALLET: 'click_on_pay_with_digital_wallet_button',

  // Pedido realizado
  ORDER_PLACED: 'webview_order_placed',
  ORDER_PLACED_CALLBACK: 'order_placed',

  // Rastreio de pedido
  ORDER_TRACK: 'webview_order_track',

  // Meus pedidos
  MY_ORDERS: 'webview_my_orders',
  ORDERS_TAB: 'click_orders_tab_item',

  // Promoções
  PROMOTIONS: 'webview_promotions',
  PROMOTIONS_TAB: 'click_promotions_tab_item',
  ON_COUPON_CARD: 'click_on_coupon_card',
  PROMOTIONS_CG_REDEEM: 'click_promotions_cg_redeem_btn',
  PROMOTIONS_LOYALTY_REDEEM: 'click_promotions_loyalty_redeem_btn',
  REDEEM_CASHBACK: 'click_redeem_cashback',

  // Cupom
  CHECKOUT_COUPON_APPLY: 'click_checkout_coupon_apply',
  CHECKOUT_COUPON_REMOVE: 'click_checkout_coupon_remove',
  VALIDATE_COUPON: 'click_validate_coupon',

  // Busca
  SEARCH_PERFORMED: 'search_performed',
  PRODUCT_NOT_FOUND: 'product_not_found',

  // Produto
  PRODUCT_VIEWED_TIME: 'product_viewed_time',
  CATEGORY_CLICKED: 'category_clicked',

  // Carrinho
  CART_ABANDONED: 'cart_abandoned',

  // Checkout
  CHECKOUT_ERROR: 'checkout_error',
  PAYMENT_METHOD_CONFIRMED: 'payment_method_confirmed',

  // Pagamento
  PAYMENT_FAILED: 'payment_failed',

  // Promoções / fidelização
  LOYALTY_PROGRAM_VIEWED: 'loyalty_program_viewed',
  ORDER_REORDERED: 'order_reordered',
}

// ─── Barreira de Session Replay ───────────────────────────────────────────────
const SR_LIMIT     = 100
const SR_COUNT_KEY = 'amp_sr_count'
const SR_SEEN_KEY  = 'amp_sr_session_seen'

function sessionReplayAllowed() {
  // Já contabilizou esta sessão do browser — não duplica
  if (sessionStorage.getItem(SR_SEEN_KEY)) return false

  const count = parseInt(localStorage.getItem(SR_COUNT_KEY) || '0', 10)
  if (count >= SR_LIMIT) {
    console.info(`[Amplitude] Session Replay desabilitado: limite de ${SR_LIMIT} gravações atingido.`)
    return false
  }

  sessionStorage.setItem(SR_SEEN_KEY, '1')
  localStorage.setItem(SR_COUNT_KEY, String(count + 1))
  return true
}

// ─── Inicialização ────────────────────────────────────────────────────────────
export const initAmplitude = (apiKey) => {
  if (import.meta.env.VITE_AMPLITUDE_ENABLED === 'false') {
    console.info('[Amplitude] desligado. Use npm run dev:amplitude para ligar.')
    return
  }

  if (!apiKey) {
    console.warn('[Amplitude] VITE_AMPLITUDE_API_KEY não encontrada.')
    return
  }

  const sampleRate = import.meta.env.VITE_AMPLITUDE_SAMPLE_RATE
    ? parseFloat(import.meta.env.VITE_AMPLITUDE_SAMPLE_RATE)
    : 0.003

  // Plugin ANTES do init — requisito obrigatório da documentação oficial
  if (sessionReplayAllowed()) {
    amplitude.add(sessionReplayPlugin({ sampleRate }))
  }
  amplitude.init(apiKey, {
    autocapture: true,
    defaultTracking: {
      pageViews: false,
      sessions: true,
      formInteractions: false,
      fileDownloads: false,
    },
  })

  // Expõe o SDK em window para validação via DevTools (apenas em dev)
  if (import.meta.env.DEV) {
    window.amplitude = amplitude
  }
}

// ─── Track helper ─────────────────────────────────────────────────────────────
export const trackEvent = (eventName, properties = {}) => {
  amplitude.track(eventName, properties)
}
