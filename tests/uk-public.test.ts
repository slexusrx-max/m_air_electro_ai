import test from 'node:test';
import assert from 'node:assert/strict';
import { ukrainianPublicRoutes, isUkrainianPublicPath } from '../lib/i18n/uk-public';
import { calculateBattery } from '../lib/electrical-calculations';
import { isPublicMeasurementPath } from '../lib/analytics';
import sitemap from '../app/sitemap';
import { buildMetadata } from '../lib/metadata';
test('only actually translated Ukrainian pages are declared, without rewriting unlocalized routes',()=>{
  for(const path of ukrainianPublicRoutes){assert.equal(isUkrainianPublicPath(path),true);assert.equal(isUkrainianPublicPath(path+'?x=example'),true);}
  for(const path of ['/','/en','/uk/private','/uk/marketplace','/uk/dashboard','/uk/marketplace/products/not-translated']) assert.equal(isUkrainianPublicPath(path),false);
  assert.equal(isPublicMeasurementPath('/uk/dashboard'),false);
});
test('UA sitemap records are unique and root alternates are reciprocal',()=>{
  const entries=sitemap();const root='https://mairelectroai.com';
  assert.equal(new Set(entries.map(x=>x.url)).size,entries.length);
  for(const path of ukrainianPublicRoutes) assert.ok(entries.find(x=>x.url===root+path));
  for(const path of ['/','/en','/uk']) assert.equal(entries.find(x=>x.url===root+path)?.alternates?.languages?.uk,root+'/uk');
  for (const path of ['/', '/en', '/uk', '/pl']) assert.equal(entries.find(x=>x.url===root+path)?.alternates?.languages?.pl,root+'/pl');
  assert.equal(buildMetadata({title:'Україна',locale:'uk',path:'/uk/marketplace/water'}).alternates?.canonical,root+'/uk/marketplace/water');
});
test('the UA battery estimate reuses the same validated formula',()=>{
  const r=calculateBattery({loadPowerWatts:100,backupHours:6,systemVoltage:12.8,inverterEfficiencyPercent:90,maxDepthOfDischargePercent:80});
  assert.equal(r.requiredLoadEnergyWh,600);assert.ok(Math.abs(r.minimumNominalWh-833.3333333)<0.001);
});
