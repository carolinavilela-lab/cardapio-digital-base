/**
 * Script de teste de fluxos do cardápio.
 * USA UM ÚNICO contexto/sessão — evita estourar a cota do Amplitude Session Replay.
 * Navegação via history.pushState (SPA) em vez de page.goto() para não criar novas sessões.
 */
const { chromium } = require('playwright');

const BASE   = 'http://localhost:5173';
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

async function wait(ms) { return new Promise(r => setTimeout(r, ms)); }

async function navigate(page, path) {
  // Navega via React Router sem full reload — mantém a mesma sessão Amplitude
  if (page.isClosed()) return;
  await page.evaluate((p) => window.history.pushState({}, '', p), path);
  await page.waitForTimeout(600);
}

async function scroll(page, times = 3) {
  for (let i = 0; i < times; i++) {
    await page.evaluate(() => window.scrollBy(0, window.innerHeight * 0.55));
    await wait(500);
  }
}

(async () => {
  const browser = await chromium.launch({
    headless: false,
    slowMo: 300,
    executablePath: CHROME,
  });

  // UM único contexto = UMA sessão no Amplitude
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15',
  });
  const page = await context.newPage();

  page.on('console', msg => {
    if (msg.type() === 'error') console.log('[ERRO]', msg.text().slice(0, 120));
  });

  const srStatus = [];
  page.on('response', async res => {
    if (res.url().includes('api-sr.amplitude.com')) srStatus.push(res.status());
  });

  // Carrega o app UMA vez
  await page.goto(BASE, { waitUntil: 'domcontentloaded' });
  await wait(2000);

  console.log('\n🚀 Iniciando 10 flows (1 sessão Amplitude)\n');

  // Flow 1 — Usuário curioso, só rola
  console.log('▶ Flow 1 — curioso');
  await scroll(page, 5);
  await wait(800);

  // Flow 2 — Clica nas categorias
  console.log('▶ Flow 2 — navega categorias');
  const tabs = await page.$$('[aria-label="Menu de categorias"], .hide-scrollbar button');
  for (const tab of tabs.slice(0, 4)) { await tab.click().catch(() => {}); await wait(700); }

  // Flow 3 — Abre produto, busca sem resultado
  console.log('▶ Flow 3 — busca sem resultado');
  await navigate(page, '/produto/1');
  await scroll(page, 2);
  const input = await page.$('input[placeholder*="Pesquise"]');
  if (input) { await input.click(); await input.type('yakisoba', { delay: 100 }); await wait(1200); await input.fill(''); }

  // Flow 4 — Vai ao carrinho e abandona
  console.log('▶ Flow 4 — abandona carrinho');
  await navigate(page, '/carrinho');
  await scroll(page, 2);
  await wait(1500);
  await navigate(page, '/');
  await wait(800);

  // Flow 5 — Tenta checkout sem endereço
  console.log('▶ Flow 5 — checkout_error');
  await navigate(page, '/checkout');
  await scroll(page, 3);
  const btns = await page.$$('button');
  for (const btn of btns) {
    const txt = (await btn.textContent() || '').trim();
    if (txt.includes('Escolha onde') || txt.includes('Ir para')) { await btn.click().catch(() => {}); await wait(800); }
  }

  // Flow 6 — Promos + Cashback
  console.log('▶ Flow 6 — promos + cashback');
  await navigate(page, '/promos');
  await scroll(page, 2);
  for (const btn of await page.$$('button')) {
    if ((await btn.textContent() || '').trim() === 'Cashback') { await btn.click().catch(() => {}); await wait(1000); break; }
  }
  await scroll(page, 2);

  // Flow 7 — Meus pedidos
  console.log('▶ Flow 7 — meus pedidos');
  await navigate(page, '/pedidos');
  await scroll(page, 2);
  await wait(1000);

  // Flow 8 — Tela de PIX
  console.log('▶ Flow 8 — pagamento pix');
  await navigate(page, '/pagamento/pix');
  await wait(3000);
  await scroll(page, 1);

  // Flow 9 — Fluxo completo
  console.log('▶ Flow 9 — fluxo completo');
  await navigate(page, '/');
  await scroll(page, 2);
  await navigate(page, '/produto/2');
  await scroll(page, 3);
  await navigate(page, '/identificacao');
  await scroll(page, 2);
  await navigate(page, '/checkout');
  await scroll(page, 4);

  // Flow 10 — Cupom + produto diferente
  console.log('▶ Flow 10 — cupom + produto');
  await navigate(page, '/promos');
  await scroll(page, 2);
  await navigate(page, '/produto/3');
  await scroll(page, 3);
  const searchInput = await page.$('input[placeholder*="Pesquise"]');
  if (searchInput) { await searchInput.click(); await searchInput.type('bacon', { delay: 100 }); await wait(1000); }

  // Volta para home para flush do Amplitude
  await navigate(page, '/');
  console.log('\n⏳ Aguardando flush do Amplitude...');
  await wait(6000);

  const ok  = srStatus.filter(s => s === 200).length;
  const e402 = srStatus.filter(s => s === 402).length;
  console.log('\n✅ 10 flows concluídos em 1 sessão Amplitude');
  console.log(`   SR 200 OK: ${ok} | SR 402 cota: ${e402} | Total: ${srStatus.length}`);

  await browser.close();
})();
