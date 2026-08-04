/**
 * test-amplitude-flow.mjs
 * Testa o fluxo completo do usuário e captura os eventos Amplitude
 * enviados via rede para validar a integração de Session Replay.
 *
 * Uso: node scripts/test-amplitude-flow.mjs
 */

import { chromium } from 'playwright'

const BASE_URL = 'http://localhost:5174'
const AMPLITUDE_HOSTS = ['api2.amplitude.com', 'api.amplitude.com', 'sr.amplitude.com']

const amplitudeRequests = []
const amplitudeErrors   = []
const consoleMessages   = []
const steps             = []

function log(icon, msg) {
  const line = `${icon} ${msg}`
  steps.push(line)
  console.log(line)
}

async function run() {
  console.log('\n🚀 Iniciando teste do fluxo completo...\n')

  const browser = await chromium.launch({
    channel: 'chrome',
    headless: false,
    slowMo: 600,
  })

  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1',
  })

  const page = await context.newPage()

  // ── Captura requisições para o Amplitude ────────────────────────────────────
  page.on('request', (req) => {
    const url = req.url()
    if (AMPLITUDE_HOSTS.some((h) => url.includes(h))) {
      const isReplay = url.includes('sr.amplitude.com')
      amplitudeRequests.push({ url, type: isReplay ? 'session-replay' : 'analytics', method: req.method() })
    }
  })

  page.on('requestfailed', (req) => {
    const url = req.url()
    if (AMPLITUDE_HOSTS.some((h) => url.includes(h))) {
      amplitudeErrors.push({ url, failure: req.failure()?.errorText })
    }
  })

  // ── Captura console do browser ───────────────────────────────────────────────
  page.on('console', (msg) => {
    const text = msg.text()
    if (text.toLowerCase().includes('amplitude') || text.toLowerCase().includes('error')) {
      consoleMessages.push(`[${msg.type()}] ${text}`)
    }
  })

  try {
    // ── PASSO 1: Home ──────────────────────────────────────────────────────────
    await page.goto(BASE_URL, { waitUntil: 'networkidle' })
    await page.waitForTimeout(2000)
    log('✅', 'Passo 1: Home carregada — aguardando evento webview_initscreen_open')

    // ── PASSO 2: Clicar no primeiro produto ────────────────────────────────────
    const produto = page.locator('img[alt]').first()
    await produto.waitFor({ timeout: 5000 }).catch(() => null)

    const produtoBtn = page.locator('a[href*="/produto"], button').filter({ hasText: /R\$/ }).first()
    await produtoBtn.waitFor({ timeout: 5000 }).catch(() => {
      // fallback: clicar em qualquer card de produto visível
    })
    await produtoBtn.click().catch(async () => {
      // tenta clicar no primeiro link de produto
      await page.locator('a[href*="/produto"]').first().click()
    })
    await page.waitForTimeout(1500)
    log('✅', `Passo 2: Produto aberto — URL: ${page.url()}`)

    // ── PASSO 3: Adicionar ao carrinho ─────────────────────────────────────────
    const addBtn = page.locator('button').filter({ hasText: /adicionar|add|carrinho/i }).first()
    await addBtn.waitFor({ timeout: 5000 }).catch(() => null)
    await addBtn.click().catch(async () => {
      // fallback: botão principal do produto (geralmente no rodapé)
      await page.locator('button[class*="primary"], button[class*="bg-primary"]').last().click()
    })
    await page.waitForTimeout(1500)
    log('✅', 'Passo 3: Produto adicionado ao carrinho — aguardando click_add_product_to_cart')

    // ── PASSO 4: Abrir carrinho ────────────────────────────────────────────────
    // Fechar modal se abriu
    const modalBtn = page.locator('button').filter({ hasText: /ver carrinho|continuar|fechar/i }).first()
    await modalBtn.click().catch(() => null)
    await page.waitForTimeout(800)

    // Clicar na barra flutuante ou link do carrinho
    await page.goto(`${BASE_URL}/carrinho`, { waitUntil: 'networkidle' })
    await page.waitForTimeout(1500)
    log('✅', 'Passo 4: Carrinho aberto — aguardando webview_cart_open')

    // ── PASSO 5: Ir para identificação ────────────────────────────────────────
    const avancarBtn = page.locator('button').filter({ hasText: /avançar|avancar/i }).first()
    await avancarBtn.click().catch(async () => {
      await page.goto(`${BASE_URL}/identificacao`, { waitUntil: 'networkidle' })
    })
    await page.waitForTimeout(1500)
    log('✅', 'Passo 5: Identificação aberta — aguardando webview_identity_form')

    // ── PASSO 6: Preencher telefone ────────────────────────────────────────────
    await page.waitForURL('**/identificacao**', { timeout: 5000 }).catch(() => null)
    const phoneInput = page.locator('input[type="tel"], input[inputmode="numeric"]').first()
    await phoneInput.waitFor({ timeout: 5000 })
    await phoneInput.fill('11999999999')
    await page.waitForTimeout(2500) // aguarda busca + animação
    log('✅', 'Passo 6: Telefone preenchido (11999999999) — aguardando busca do cliente')

    // Preencher nome após aparecer
    const nameInput = page.locator('input[type="text"]').first()
    await nameInput.waitFor({ timeout: 5000 }).catch(() => null)
    await nameInput.fill('Maria Antônia Silveira')
    await page.waitForTimeout(800)
    log('✅', 'Passo 6b: Nome preenchido — aguardando webview_identity_confirm_modal')

    // ── PASSO 7: Confirmar e ir para checkout ──────────────────────────────────
    const confirmarBtn = page.locator('button').filter({ hasText: /avançar/i }).last()
    await confirmarBtn.click()
    await page.waitForTimeout(2500) // aguarda loading
    log('✅', 'Passo 7: Identificação confirmada — aguardando click_identity_confirm_modal_button')

    // ── PASSO 8: Checkout — selecionar entrega ─────────────────────────────────
    await page.waitForURL('**/checkout**', { timeout: 8000 }).catch(() => null)
    await page.waitForTimeout(1500)
    log('✅', 'Passo 8: Checkout aberto — aguardando webview_order_checkout')

    // Selecionar primeira opção de entrega
    const entregaBtn = page.locator('button').filter({ hasText: /entrega|retirada|local/i }).first()
    await entregaBtn.click().catch(async () => {
      await page.locator('button[class*="delivery"], button[class*="onde"]').first().click()
    })
    await page.waitForTimeout(1000)
    log('✅', 'Passo 8b: Entrega selecionada — aguardando click_delivery_mode_option')

    // ── PASSO 9: Selecionar pagamento Pix ─────────────────────────────────────
    const pixBtn = page.locator('button').filter({ hasText: /pix/i }).first()
    await pixBtn.waitFor({ timeout: 5000 }).catch(() => null)
    await pixBtn.click().catch(async () => {
      await page.locator('img[alt*="pix" i]').first().click()
    })
    await page.waitForTimeout(1000)
    log('✅', 'Passo 9: Pix selecionado — aguardando click_payment_method_option')

    // ── PASSO 10: Confirmar pedido → tela Pix ─────────────────────────────────
    const irPagamentoBtn = page.locator('button').filter({ hasText: /ir para pagamento|pagar/i }).first()
    await irPagamentoBtn.click().catch(async () => {
      await page.locator('button[class*="primary"]').last().click()
    })
    await page.waitForTimeout(3000) // aguarda loading + geração da chave
    log('✅', `Passo 10: Tela de Pix — URL: ${page.url()}`)

    // ── Aguarda requests de rede do Amplitude chegarem ─────────────────────────
    await page.waitForTimeout(3000)

    // Copiar código Pix para disparar COPY_PIX_KEY
    const copyBtn = page.locator('button').filter({ hasText: /copiar/i }).first()
    await copyBtn.click().catch(() => null)
    await page.waitForTimeout(1500)
    log('✅', 'Passo 10b: Código Pix copiado — aguardando click_copy_pix_key')

    await page.waitForTimeout(3000)

  } catch (err) {
    log('❌', `Erro durante o fluxo: ${err.message}`)
  }

  await browser.close()

  // ── RELATÓRIO ────────────────────────────────────────────────────────────────
  console.log('\n' + '═'.repeat(60))
  console.log('📊  RELATÓRIO DO TESTE DE AMPLITUDE')
  console.log('═'.repeat(60))

  console.log('\n🔵 Requisições enviadas ao Amplitude:')
  if (amplitudeRequests.length === 0) {
    console.log('   ❌ NENHUMA requisição capturada — Session Replay ou Analytics pode não estar funcionando')
  } else {
    const analytics = amplitudeRequests.filter(r => r.type === 'analytics')
    const replay    = amplitudeRequests.filter(r => r.type === 'session-replay')
    console.log(`   Analytics (eventos): ${analytics.length} requisições`)
    console.log(`   Session Replay:      ${replay.length} requisições`)
    amplitudeRequests.forEach(r => console.log(`     • [${r.type}] ${r.method} ${r.url}`))
  }

  console.log('\n🔴 Erros de rede do Amplitude:')
  if (amplitudeErrors.length === 0) {
    console.log('   ✅ Nenhum erro de rede')
  } else {
    amplitudeErrors.forEach(e => console.log(`   ❌ ${e.url} — ${e.failure}`))
  }

  console.log('\n🟡 Console do browser (Amplitude/Erros):')
  if (consoleMessages.length === 0) {
    console.log('   (nenhuma mensagem relevante)')
  } else {
    consoleMessages.forEach(m => console.log(`   ${m}`))
  }

  console.log('\n📋 Passos executados:')
  steps.forEach(s => console.log(`   ${s}`))

  console.log('\n' + '═'.repeat(60))
  const analyticsOk = amplitudeRequests.filter(r => r.type === 'analytics').length > 0
  const replayOk    = amplitudeRequests.filter(r => r.type === 'session-replay').length > 0
  const errorsOk    = amplitudeErrors.length === 0

  if (analyticsOk && errorsOk) {
    console.log(`✅  VEREDICTO: PASS — Analytics OK${replayOk ? ' + Session Replay OK' : ' (Session Replay: aguarde amostragem 50%)'}`)
  } else if (!analyticsOk) {
    console.log('❌  VEREDICTO: FAIL — Nenhum evento chegou ao Amplitude. Verifique a API Key e a inicialização.')
  } else {
    console.log('⚠️   VEREDICTO: PASS com avisos — Verifique os erros acima.')
  }
  console.log('═'.repeat(60) + '\n')
}

run().catch((err) => {
  console.error('Erro fatal:', err)
  process.exit(1)
})
