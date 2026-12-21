import { test, expect } from '@playwright/test';
for (const locale of ['ro','en']) for (const width of [390,1440]) test(`water offer and comparison corrections ${locale} ${width}`, async ({page}) => {
 const prefix=locale==='en'?'/en':'';await page.setViewportSize({width,height:900});
 await page.goto(prefix+'/marketplace/water');
 const card=page.locator('article').filter({has:page.getByRole('heading',{name:'Waterdrop K19H',exact:true})});
 await expect(card.locator('dl')).not.toContainText('Feed SKU');
 const finder=page.locator('.water-actions a[href="#finder"]');await expect(finder).toContainText(locale==='ro'?'Găsește':'Find');await finder.click();await expect(page.locator('#finder')).toBeInViewport();
 await page.goto(prefix+'/marketplace/products/waterdrop-k19h');const cta=page.locator('.product-detail [data-supplier-product="waterdrop-k19h"]');await expect(cta).toHaveAttribute('data-tracking-status','disabled');await expect(cta).toHaveAttribute('data-market-status','blocked-romania');expect(await cta.getAttribute('href')).toBeNull();
 await expect(page.locator('.product-grid [data-supplier-product]')).toHaveCount(3);
 for (const id of ['waterdrop-a1','waterdrop-c1h','waterdrop-a2']) await expect(page.locator('.product-grid [data-supplier-product="'+id+'"]')).toHaveCount(1);
 await page.goto(prefix+'/compare?ids=waterdrop-k19h,waterdrop-g3p600');
 const row=page.locator('tr').filter({has:page.getByRole('rowheader',{name:locale==='ro'?'Tehnologie':'Technology',exact:true})});await expect(row).toHaveCount(1);await expect(row.locator('td')).toHaveText(['RO','RO']);
 await expect(page.getByRole('rowheader',{name:/Nominal energy|Energie nominala/})).toHaveCount(0);
});

for (const locale of ['ro', 'en'] as const) {
  test(`G3P600 cartridge lookup keeps the Romanian offer gate (${locale})`, async ({ page }) => {
    const prefix = locale === 'en' ? '/en' : '';
    const product = prefix + '/marketplace/products/waterdrop-g3p600';
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(prefix + '/marketplace/water/replacement-filters');
    await page.getByRole('link', { name: /CF, CB.*RO.*Waterdrop G3P600/ }).click();
    await expect(page).toHaveURL(url => url.pathname === product && url.hash === '#replacement-cartridges');
    const block = page.locator('#replacement-cartridges');
    await expect(block.getByRole('heading')).toHaveText(locale === 'ro'
      ? 'Cartușe de schimb pentru Waterdrop G3P600' : 'Replacement cartridges for Waterdrop G3P600');
    await expect(block.locator('dl div')).toHaveText(['CFWD-G3-N1CF', 'CBWD-G3-N3CB', 'ROWD-G3P600-RO']);
    await expect(block.getByRole('link', { name: /neafiliat|non-affiliate/ })).toHaveAttribute('href',
      'https://www.waterdropfilter.eu/en-ro/products/reverse-osmosis-water-filtration-system-g3p600');
    const gate = page.locator('.product-detail [data-supplier-product="waterdrop-g3p600"]');
    await expect(gate).toHaveAttribute('data-market-status', 'blocked-romania');
    await expect(gate).toHaveAttribute('data-tracking-status', 'disabled');
    expect(await gate.getAttribute('href')).toBeNull();
    await expect(block.locator('[data-supplier-product]')).toHaveCount(0);
    await page.goto(prefix + '/marketplace/products/waterdrop-g3p800');
    await expect(page.locator('#replacement-cartridges')).toHaveCount(0);
  });
}
