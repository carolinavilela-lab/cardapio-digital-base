/**
 * Jornada completa com pagamento PIX — 1 sessão Amplitude
 * Fluxo: Home → Produto → Adicionar ao carrinho → Identificação → Checkout (PIX) → Tela PIX → Pedido realizado
 */
const { chromium } = require('playwright');

const BASE   = 'http://localhost:5173';
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

async function wait(ms) { return new Promise(r => setTimeout(r, ms)); }

async function navigate(page, path) {
  if (page.isClosed()) return;
  await page.evaluate((p) => window.history.pushState({}, '', p), path);
  await page.waitForTimeout(700);
}

async function scroll(page, times = 3) {
  for (let i = 0; i < times; i++) {
    await page.evaluate(() => window.scrollBy(0, window.innerHeight * 0.5));
    await wait(500);
  }
}

(async () => {
  const browser = await chromium.launch({
    headless: false,
    slowMo: 400,
    executablePath: CHROME,
  });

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

  // ── 1. Home ──────────────────────────────────────────────────────────────────
  console.log('\n🛒 Iniciando jornada completa PIX\n');
  console.log('▶ [1/8] Home — navegando cardápio');
  await page.goto(BASE, { waitUntil: 'domcontentloaded' });
  await wait(2000);
  await scroll(page, 3);

  // ── 2. Produto — Cheeseburguer ────────────────────────────────────────────────
  console.log('▶ [2/8] Produto — abrindo Cheeseburguer');
  await navigate(page, '/produto/cheeseburguer');
  await wait(1500);
  await scroll(page, 2);

  // Seleciona um molho (opção obrigatória)
  console.log('   Selecionando molho...');
  const opcoes = await page.$$('button[class*="rounded-full"], input[type="radio"]');
  for (const opt of opcoes.slice(0, 3)) {
    await opt.click().catch(() => {});
    await wait(500);
  }
  await scroll(page, 2);
  await wait(800);

  // Clica em "Adicionar ao carrinho" (bottom bar)
  console.log('   Adicionando ao carrinho...');
  const bottomBar = await page.$('button[class*="bg-primary"]:not([disabled])');
  if (bottomBar) {
    await bottomBar.click().catch(() => {});
    await wait(1200);
  }

  // Confirma no modal "Ir para o carrinho"
  const sheetBtns = await page.$$('button[class*="bg-primary"]');
  for (const btn of sheetBtns) {
    const txt = (await btn.textContent() || '').trim();
    if (txt.includes('carrinho') || txt.includes('Carrinho')) {
      await btn.click().catch(() => {});
      await wait(1000);
      break;
    }
  }

  // ── 3. Carrinho ───────────────────────────────────────────────────────────────
  console.log('▶ [3/8] Carrinho — revisando pedido');
  await navigate(page, '/carrinho');
  await wait(1000);
  await scroll(page, 2);
  await wait(1000);

  // Botão "Fechar pedido" ou similar
  const btnFechar = await page.$('button[class*="bg-primary"]');
  if (btnFechar) {
    await btnFechar.click().catch(() => {});
    await wait(1000);
  }

  // ── 4. Identificação ─────────────────────────────────────────────────────────
  console.log('▶ [4/8] Identificação — preenchendo dados');
  await navigate(page, '/identificacao');
  await wait(1000);

  const telInput = await page.$('input[type="tel"]');
  if (telInput) {
    await telInput.click();
    await telInput.type('11999887766', { delay: 120 });
    await wait(1800); // aguarda fase "buscando"
  }

  // Campo nome (aparece após busca)
  const nomeInput = await page.$('input[placeholder*="Nome"]');
  if (nomeInput) {
    await nomeInput.click();
    await nomeInput.type('João Silva', { delay: 100 });
    await wait(600);
  }

  // Botão Avançar
  const btnAvancar = await page.$('button[class*="bg-primary"]');
  if (btnAvancar) {
    await btnAvancar.click().catch(() => {});
    await wait(2000); // aguarda fase "salvando"
  }

  // ── 5. Checkout ───────────────────────────────────────────────────────────────
  console.log('▶ [5/8] Checkout — selecionando entrega e pagamento');
  await navigate(page, '/checkout');
  await wait(1500);
  await scroll(page, 1);

  // Seleciona "Casa" (endereço salvo)
  console.log('   Selecionando endereço salvo (Casa)...');
  const allBtns = await page.$$('button');
  for (const btn of allBtns) {
    const txt = (await btn.textContent() || '').trim();
    if (txt.includes('Casa') || txt.includes('Rua São Lucas')) {
      await btn.click().catch(() => {});
      await wait(1200);
      break;
    }
  }

  await scroll(page, 2);
  await wait(800);

  // Seleciona PIX
  console.log('   Selecionando PIX...');
  const btnsAtuais = await page.$$('button');
  for (const btn of btnsAtuais) {
    const txt = (await btn.textContent() || '').trim();
    if (txt === 'Pix' || txt.includes('Pix')) {
      await btn.click().catch(() => {});
      await wait(1000);
      break;
    }
  }

  await scroll(page, 2);
  await wait(1000);

  // Botão "Ir para pagamento"
  console.log('   Confirmando pedido...');
  const btnsFinais = await page.$$('button[class*="bg-primary"]');
  for (const btn of btnsFinais) {
    const txt = (await btn.textContent() || '').trim();
    if (txt.includes('pagamento') || txt.includes('Ir para')) {
      await btn.click().catch(() => {});
      await wait(1500);
      break;
    }
  }

  // ── 6. Tela PIX ───────────────────────────────────────────────────────────────
  console.log('▶ [6/8] Pagamento PIX — copiando chave');
  await navigate(page, '/pagamento/pix');
  await wait(2000);
  await scroll(page, 1);

  // Clica em "Copiar chave PIX" (aciona navegação para pedido realizado)
  const btnCopiar = await page.$('button[class*="bg-pix"]');
  if (btnCopiar) {
    await btnCopiar.click().catch(() => {});
    await wait(2000);
  }

  // ── 7. Pedido Realizado ────────────────────────────────────────────────────────
  console.log('▶ [7/8] Pedido realizado — tela de confirmação');
  await navigate(page, '/pedido-realizado');
  await wait(2000);
  await scroll(page, 2);
  await wait(1000);

  // ── 8. Home — flush Amplitude ─────────────────────────────────────────────────
  console.log('▶ [8/8] Voltando à home para flush do Amplitude');
  await navigate(page, '/');
  console.log('\n⏳ Aguardando flush do Amplitude...');
  await wait(6000);

  const ok   = srStatus.filter(s => s === 200).length;
  const e402 = srStatus.filter(s => s === 402).length;
  console.log('\n✅ Jornada PIX completa!');
  console.log(`   SR 200 OK: ${ok} | SR 402 cota: ${e402} | Total: ${srStatus.length}`);

  await browser.close();
})();
