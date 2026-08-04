const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({
    headless: false,
    slowMo: 600,
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  });

  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
  });

  const page = await context.newPage();
  const srRequests = [], analyticsRequests = [], errors = [];

  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()) });
  page.on('response', async res => {
    const url = res.url();
    if (url.includes('api-sr.amplitude.com')) {
      const status = res.status();
      srRequests.push({ url: url.split('?')[0], status });
      if (status !== 200) console.log(`  ⚠ Session Replay status ${status}: ${url}`);
    }
    if (url.includes('api2.amplitude.com')) {
      analyticsRequests.push({ status: res.status() });
    }
  });

  const go = async (path) => {
    await page.goto(`http://localhost:5175${path}`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1500);
  };

  const scroll = async (times = 3) => {
    for (let i = 0; i < times; i++) {
      await page.evaluate(() => window.scrollBy(0, 280));
      await page.waitForTimeout(700);
    }
  };

  console.log('1. Home...');
  await go('/');
  await scroll(4);

  console.log('2. Produto...');
  await go('/produto/1');
  await scroll(4);

  console.log('3. Carrinho...');
  await go('/carrinho');
  await scroll(2);

  console.log('4. Identificacao...');
  await go('/identificacao');
  await scroll(2);

  console.log('5. Checkout...');
  await go('/checkout');
  await scroll(4);

  console.log('6. Promos...');
  await go('/promos');
  await scroll(3);

  console.log('7. Pedidos...');
  await go('/pedidos');
  await scroll(2);

  console.log('8. Home final (flush)...');
  await go('/');
  await page.waitForTimeout(6000);

  console.log('\n=== RESULTADO ===');
  console.log(`Analytics (api2.amplitude.com): ${analyticsRequests.length} requests`);
  const ok = srRequests.filter(r => r.status === 200).length;
  const fail = srRequests.filter(r => r.status !== 200);
  console.log(`Session Replay (api-sr.amplitude.com): ${srRequests.length} requests | ${ok} OK | ${fail.length} com erro`);
  fail.forEach(r => console.log(`  ✗ ${r.status} ${r.url}`));
  if (errors.length) { console.log('Erros de console:'); errors.forEach(e => console.log(' -', e.slice(0, 120))); }
  else console.log('Nenhum erro de console.');

  await browser.close();
  console.log('\nConcluído.');
})();
