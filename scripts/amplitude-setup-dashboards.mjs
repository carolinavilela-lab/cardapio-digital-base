/**
 * amplitude-setup-dashboards.mjs
 *
 * Cria dashboards completos no Amplitude com cruzamento de dados
 * para mapear todos os eventos do cardápio digital.
 *
 * Uso:
 *   AMPLITUDE_API_KEY=xxx AMPLITUDE_SECRET_KEY=yyy node scripts/amplitude-setup-dashboards.mjs
 *
 * Ou com as variáveis já no .env:
 *   node -r dotenv/config scripts/amplitude-setup-dashboards.mjs dotenv_config_path=cardapio-digital/.env
 */

import https from 'https'

// ─── Config ──────────────────────────────────────────────────────────────────

const API_KEY    = process.env.AMPLITUDE_API_KEY    || process.env.VITE_AMPLITUDE_API_KEY
const SECRET_KEY = process.env.AMPLITUDE_SECRET_KEY

if (!API_KEY || !SECRET_KEY) {
  console.error('❌  Defina AMPLITUDE_API_KEY e AMPLITUDE_SECRET_KEY antes de rodar.')
  console.error('    node -r dotenv/config scripts/amplitude-setup-dashboards.mjs dotenv_config_path=cardapio-digital/.env')
  process.exit(1)
}

const AUTH = Buffer.from(`${API_KEY}:${SECRET_KEY}`).toString('base64')

// ─── HTTP helper ─────────────────────────────────────────────────────────────

function request(method, path, body) {
  return new Promise((resolve, reject) => {
    const payload = body ? JSON.stringify(body) : null
    const options = {
      hostname: 'amplitude.com',
      path,
      method,
      headers: {
        Authorization: `Basic ${AUTH}`,
        'Content-Type': 'application/json',
        ...(payload ? { 'Content-Length': Buffer.byteLength(payload) } : {}),
      },
    }

    const req = https.request(options, (res) => {
      let data = ''
      res.on('data', (chunk) => (data += chunk))
      res.on('end', () => {
        if (res.statusCode >= 400) {
          reject(new Error(`HTTP ${res.statusCode}: ${data}`))
        } else {
          resolve(JSON.parse(data || '{}'))
        }
      })
    })

    req.on('error', reject)
    if (payload) req.write(payload)
    req.end()
  })
}

// ─── Amplitude Chart API builders ────────────────────────────────────────────
// Referência: https://www.docs.developers.amplitude.com/analytics/apis/dashboard-rest-api/

function eventSegment(eventType) {
  return { event_type: eventType }
}

/**
 * Gráfico de linha com volume de eventos ao longo do tempo
 */
function lineChart({ title, events, groupBy }) {
  return {
    title,
    type: 'linechart',
    definition: {
      metrics: events.map((e) => ({
        event: eventSegment(e),
        measure: 'totals',
      })),
      time: { unit: 'day', value: 30 },
      ...(groupBy ? { group_by: [{ type: 'event', value: groupBy }] } : {}),
    },
  }
}

/**
 * Funil entre eventos em sequência
 */
function funnelChart({ title, steps }) {
  return {
    title,
    type: 'funnel',
    definition: {
      steps: steps.map((e) => ({ event: eventSegment(e) })),
      time: { unit: 'day', value: 30 },
      conversion_window: { value: 1, unit: 'day' },
      order: 'this_order',
    },
  }
}

/**
 * Retenção a partir de um evento inicial
 */
function retentionChart({ title, startEvent, returnEvent }) {
  return {
    title,
    type: 'retention',
    definition: {
      start_event: eventSegment(startEvent),
      return_event: eventSegment(returnEvent),
      time: { unit: 'day', value: 30 },
      retention_type: 'n_day',
    },
  }
}

/**
 * Gráfico de barras agrupado por propriedade
 */
function barChart({ title, event, groupBy }) {
  return {
    title,
    type: 'barchart',
    definition: {
      metrics: [{ event: eventSegment(event), measure: 'totals' }],
      time: { unit: 'day', value: 30 },
      group_by: [{ type: 'event', value: groupBy }],
    },
  }
}

// ─── Definição dos dashboards ─────────────────────────────────────────────────

const DASHBOARDS = [
  // ── 1. Visão Geral do Funil Principal ─────────────────────────────────────
  {
    name: '📊 Funil Principal — Cardápio → Pedido',
    description: 'Mapeia todo o fluxo do usuário desde a abertura do cardápio até o pedido realizado',
    charts: [
      funnelChart({
        title: 'Funil: Abertura → Produto → Carrinho → Checkout → Pedido',
        steps: [
          'webview_initscreen_open',
          'webview_product',
          'webview_cart_open',
          'webview_order_checkout',
          'webview_order_placed',
        ],
      }),
      lineChart({
        title: 'Volume diário de aberturas do cardápio',
        events: ['webview_initscreen_open'],
      }),
      lineChart({
        title: 'Pedidos realizados vs Checkouts iniciados',
        events: ['webview_order_checkout', 'webview_order_placed'],
      }),
      retentionChart({
        title: 'Retenção: voltou a abrir o cardápio após pedido',
        startEvent: 'webview_order_placed',
        returnEvent: 'webview_initscreen_open',
      }),
    ],
  },

  // ── 2. Produto ────────────────────────────────────────────────────────────
  {
    name: '🍔 Produto — Visualização e Conversão',
    description: 'Analisa como os usuários interagem com os produtos do cardápio',
    charts: [
      funnelChart({
        title: 'Funil: Ver produto → Selecionar → Adicionar ao carrinho',
        steps: [
          'webview_product',
          'webview_product_selection',
          'webview_product_added_modal',
          'click_add_product_to_cart',
        ],
      }),
      lineChart({
        title: 'Visualizações vs Adições ao carrinho',
        events: ['webview_product', 'click_add_product_to_cart'],
      }),
    ],
  },

  // ── 3. Carrinho ───────────────────────────────────────────────────────────
  {
    name: '🛒 Carrinho — Comportamento e Abandono',
    description: 'Analisa o comportamento dentro do carrinho e taxa de abandono',
    charts: [
      funnelChart({
        title: 'Funil: Abrir carrinho → Avançar para checkout',
        steps: [
          'webview_cart_open',
          'webview_order_checkout',
        ],
      }),
      lineChart({
        title: 'Aberturas do carrinho (barra flutuante vs navegação)',
        events: ['click_open_cart', 'webview_cart_open'],
      }),
      lineChart({
        title: 'Remoções de item vs "Adicionar mais produtos"',
        events: ['delete_cart_item', 'delete_cart_all_items', 'click_add_more_products'],
      }),
    ],
  },

  // ── 4. Checkout e Entrega ─────────────────────────────────────────────────
  {
    name: '📦 Checkout — Entrega e Pagamento',
    description: 'Cruzamento entre tipos de entrega e formas de pagamento escolhidas',
    charts: [
      funnelChart({
        title: 'Funil: Checkout → Escolher entrega → Escolher pagamento → Pedido',
        steps: [
          'webview_order_checkout',
          'click_delivery_mode_option',
          'click_payment_method_option',
          'webview_order_placed',
        ],
      }),
      barChart({
        title: 'Distribuição por tipo de entrega',
        event: 'click_delivery_mode_option',
        groupBy: 'delivery_type',
      }),
      barChart({
        title: 'Distribuição por forma de pagamento',
        event: 'click_payment_method_option',
        groupBy: 'payment_method',
      }),
      lineChart({
        title: 'Trocas de forma de pagamento (indecisão)',
        events: ['click_change_payment_method'],
      }),
      lineChart({
        title: '"Pagar na entrega" — interesse vs pagamentos online',
        events: ['click_payment_methods_tab', 'click_payment_method_option'],
      }),
    ],
  },

  // ── 5. Identificação ──────────────────────────────────────────────────────
  {
    name: '👤 Identificação — Fluxo do Usuário',
    description: 'Analisa a conversão na tela de identificação',
    charts: [
      funnelChart({
        title: 'Funil: Abrir formulário → Confirmar modal → Concluir',
        steps: [
          'webview_identity_form',
          'webview_identity_confirm_modal',
          'click_identity_confirm_modal_button',
        ],
      }),
      lineChart({
        title: 'Aberturas do formulário vs conclusões',
        events: ['webview_identity_form', 'click_identity_confirm_modal_button'],
      }),
    ],
  },

  // ── 6. Endereço ───────────────────────────────────────────────────────────
  {
    name: '📍 Endereço — Cadastro de Entrega',
    description: 'Analisa o fluxo de cadastro de novo endereço',
    charts: [
      funnelChart({
        title: 'Funil: Iniciar endereço → Salvar',
        steps: [
          'webview_new_order_address',
          'click_save_new_order_address',
          'callback_save_new_order_address',
        ],
      }),
      lineChart({
        title: 'Cadastros iniciados vs concluídos',
        events: ['webview_new_order_address', 'callback_save_new_order_address'],
      }),
      barChart({
        title: 'Endereços por bairro',
        event: 'callback_save_new_order_address',
        groupBy: 'bairro',
      }),
    ],
  },

  // ── 7. Pagamento Pix ──────────────────────────────────────────────────────
  {
    name: '⚡ Pagamento Pix — Conversão e Expiração',
    description: 'Analisa a taxa de conclusão do pagamento via Pix',
    charts: [
      funnelChart({
        title: 'Funil Pix: Abrir tela → Copiar chave → Pedido realizado',
        steps: [
          'webview_pix_payment',
          'click_copy_pix_key',
          'webview_order_placed',
        ],
      }),
      lineChart({
        title: 'Chaves copiadas vs expiradas',
        events: ['click_copy_pix_key', 'pix_key_expired_cd'],
      }),
    ],
  },

  // ── 8. Pagamento NuPay ────────────────────────────────────────────────────
  {
    name: '💜 Pagamento NuPay — CPF e Conversão',
    description: 'Analisa o comportamento no pagamento via NuPay',
    charts: [
      funnelChart({
        title: 'Funil NuPay: CPF detectado → Salvo → Pedido',
        steps: [
          'nupay_cpf_autofilled',
          'nupay_cpf_saved',
          'webview_order_placed',
        ],
      }),
      lineChart({
        title: 'CPF auto-preenchido vs digitado manualmente',
        events: ['nupay_cpf_autofilled', 'nupay_cpf_saved'],
      }),
    ],
  },

  // ── 9. Carteiras Digitais ─────────────────────────────────────────────────
  {
    name: '📱 Carteiras Digitais — Apple Pay e Google Pay',
    description: 'Compara o desempenho entre Apple Pay e Google Pay',
    charts: [
      lineChart({
        title: 'Acessos por carteira digital (Apple Pay vs GPay)',
        events: ['webview_digital_wallet_payment'],
        groupBy: 'method',
      }),
      barChart({
        title: 'Distribuição de uso por carteira',
        event: 'webview_digital_wallet_payment',
        groupBy: 'method',
      }),
      funnelChart({
        title: 'Funil: Abrir carteira → Confirmar pagamento',
        steps: [
          'webview_digital_wallet_payment',
          'click_on_pay_with_digital_wallet_button',
          'webview_order_placed',
        ],
      }),
    ],
  },

  // ── 10. Promoções e Cupons ────────────────────────────────────────────────
  {
    name: '🎟️ Promoções — Cupons e Cashback',
    description: 'Analisa o engajamento com cupons, cashback e Compre+GanheMais',
    charts: [
      lineChart({
        title: 'Acessos por aba de promoção',
        events: ['webview_promotions', 'click_promotions_tab_item'],
      }),
      barChart({
        title: 'Qual aba é mais acessada',
        event: 'click_promotions_tab_item',
        groupBy: 'tab',
      }),
      barChart({
        title: 'Cupons mais clicados',
        event: 'click_on_coupon_card',
        groupBy: 'coupon_id',
      }),
      lineChart({
        title: 'Resgates: cashback vs Compre+Ganhe vs cupom',
        events: [
          'click_redeem_cashback',
          'click_promotions_cg_redeem_btn',
          'click_promotions_loyalty_redeem_btn',
        ],
      }),
    ],
  },

  // ── 11. Meus Pedidos ──────────────────────────────────────────────────────
  {
    name: '📋 Meus Pedidos — Engajamento Pós-compra',
    description: 'Analisa o comportamento na área de pedidos e rastreio',
    charts: [
      lineChart({
        title: 'Acessos a Meus Pedidos',
        events: ['webview_my_orders'],
      }),
      barChart({
        title: 'Navegação entre abas de pedidos',
        event: 'click_orders_tab_item',
        groupBy: 'tab',
      }),
      retentionChart({
        title: 'Retenção: voltou ver pedidos após pedido realizado',
        startEvent: 'webview_order_placed',
        returnEvent: 'webview_my_orders',
      }),
    ],
  },
]

// ─── Criação via API ──────────────────────────────────────────────────────────

async function createChart(chart) {
  const res = await request('POST', '/api/2/charts', { chart })
  return res.data?.id
}

async function createDashboard(name, description, chartIds) {
  const res = await request('POST', '/api/2/dashboards', {
    dashboard: {
      name,
      description,
      chart_ids: chartIds,
    },
  })
  return res.data?.id
}

async function main() {
  console.log('🚀 Iniciando criação de dashboards no Amplitude...\n')

  for (const dashboard of DASHBOARDS) {
    console.log(`📊 Criando dashboard: ${dashboard.name}`)
    const chartIds = []

    for (const chartDef of dashboard.charts) {
      try {
        const id = await createChart(chartDef)
        chartIds.push(id)
        console.log(`   ✅ Gráfico criado: ${chartDef.title}`)
      } catch (err) {
        console.error(`   ❌ Erro no gráfico "${chartDef.title}": ${err.message}`)
      }
    }

    if (chartIds.length > 0) {
      try {
        const dashId = await createDashboard(dashboard.name, dashboard.description, chartIds)
        console.log(`   🎉 Dashboard criado! ID: ${dashId}\n`)
      } catch (err) {
        console.error(`   ❌ Erro ao criar dashboard: ${err.message}\n`)
      }
    }
  }

  console.log('✅ Processo concluído.')
}

main().catch((err) => {
  console.error('Erro fatal:', err)
  process.exit(1)
})
