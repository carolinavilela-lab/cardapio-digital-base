const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({
    headless: false,
    slowMo: 800,
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  });
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
  });
  const page = await context.newPage();

  const consoleErrors = [];
  const amplitudeLogs = [];
  page.on('console', msg => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
    if (msg.text().includes('amplitude') || msg.text().includes('Amplitude')) amplitudeLogs.push(msg.text());
  });

  // Intercept network to catch Amplitude requests
  const amplitudeRequests = [];
  page.on('request', req => {
    if (req.url().includes('amplitude') || req.url().includes('api2.amplitude.com')) {
      amplitudeRequests.push(req.url());
    }
  });

  console.log('1. Abrindo Home...');
  await page.goto('http://localhost:5175/', { waitUntil: 'networkidle' });
  await page.screenshot({ path: '/tmp/01-home.png' });
  await page.waitForTimeout(2000);

  console.log('2. Scrollando pelo cardápio...');
  await page.evaluate(() => window.scrollBy(0, 300));
  await page.waitForTimeout(800);
  await page.evaluate(() => window.scrollBy(0, 300));
  await page.waitForTimeout(800);
  await page.evaluate(() => window.scrollBy(0, 300));
  await page.waitForTimeout(800);
  await page.screenshot({ path: '/tmp/02-home-scroll.png' });

  console.log('3. Clicando em um produto...');
  // Scroll back to top and click first product
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
  
  // Try clicking first product link
  const links = await page.$$('a[href]');
  let productClicked = false;
  for (const link of links) {
    const href = await link.getAttribute('href');
    if (href && (href.includes('produto') || href.includes('product'))) {
      await link.click();
      productClicked = true;
      break;
    }
  }
  
  if (!productClicked) {
    // Try clicking any article or card-like element
    const cards = await page.$$('article, [role="button"], .cursor-pointer');
    if (cards.length > 0) {
      await cards[0].click();
    }
  }
  
  await page.waitForTimeout(2000);
  await page.screenshot({ path: '/tmp/03-produto.png' });
  console.log('   URL atual:', page.url());

  console.log('4. Procurando botão de adicionar ao carrinho...');
  const allButtons = await page.$$('button');
  let addBtn = null;
  for (const btn of allButtons) {
    const text = await btn.textContent();
    const trimmed = text?.trim().toLowerCase();
    if (trimmed?.includes('adicionar') || trimmed?.includes('add') || trimmed?.includes('carrinho')) {
      addBtn = btn;
      console.log('   Botão encontrado:', text?.trim());
      break;
    }
  }
  
  if (addBtn) {
    await addBtn.click();
    await page.waitForTimeout(1500);
    await page.screenshot({ path: '/tmp/04-added.png' });
  } else {
    console.log('   Botão de adicionar não encontrado, botões disponíveis:');
    for (const btn of allButtons) {
      const text = await btn.textContent();
      if (text?.trim()) console.log('   -', text.trim().substring(0, 50));
    }
  }

  console.log('5. Abrindo carrinho...');
  await page.goto('http://localhost:5175/carrinho', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: '/tmp/05-carrinho.png' });

  console.log('6. Indo para Identificação...');
  await page.goto('http://localhost:5175/identificacao', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: '/tmp/06-identificacao.png' });

  console.log('7. Indo para Checkout...');
  await page.goto('http://localhost:5175/checkout', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: '/tmp/07-checkout.png' });

  console.log('8. Indo para Promos...');
  await page.goto('http://localhost:5175/promos', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: '/tmp/08-promos.png' });

  console.log('9. Indo para Pedidos...');
  await page.goto('http://localhost:5175/pedidos', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: '/tmp/09-pedidos.png' });

  console.log('10. Voltando Home para flush do Amplitude...');
  await page.goto('http://localhost:5175/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(5000);
  await page.screenshot({ path: '/tmp/10-home-final.png' });

  console.log('\n=== RESUMO ===');
  console.log(`Amplitude requests enviadas: ${amplitudeRequests.length}`);
  amplitudeRequests.forEach(url => console.log(' -', url.split('?')[0]));
  
  if (consoleErrors.length > 0) {
    console.log('\nErros de console:');
    consoleErrors.forEach(e => console.log(' -', e.substring(0, 150)));
  } else {
    console.log('Nenhum erro de console!');
  }

  await browser.close();
  console.log('\nFluxo completo concluído.');
})();
