import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateBattery } from '../lib/electrical-calculations';
import { guides } from '../lib/marketplace/guides';
import { catalog } from '../lib/affiliate/catalog';
import { comparableSelection, comparisonGroup } from '../lib/marketplace/comparison';

test('inverter surge guide opens the backup calculator for inverter peak demand', () => {
  const guide = guides.find(g => g.slug === 'inverter-surge-power');
  assert.equal(guide?.calculator, '/backup-calculator');
});

test('backup sizing guide separates real AC stations from standalone batteries', () => {
  const guide = guides.find(g => g.slug === 'how-to-size-backup-battery')!;
  assert.equal(guide.equipmentGroups?.length, 2);
  const categories = ['backup-power', 'lithium-batteries'];
  guide.equipmentGroups!.forEach((group, index) => {
    assert.ok(group.title.ro && group.title.en && group.description.ro && group.description.en);
    assert.equal(new Set(group.productIds).size, 2);
    for (const id of group.productIds) {
      const product = catalog.find(p => p.id === id)!;
      assert.ok(product, id);
      assert.equal(product.kind, 'product');
      assert.notEqual(product.availability, 'unavailable');
      assert.equal(product.category, categories[index]);
      assert.ok(Number(product.facets.capacityWh) > 0);
      if (index === 0) assert.ok(Number(product.facets.power) > 0);
      assert.ok(!id.startsWith('pecron-ep'), 'expansion battery must not replace either path');
    }
  });
});

test('portable station guide opens a comparison of distinct documented AC stations', () => {
  const guide = guides.find(g => g.slug === 'how-to-choose-portable-power-station');
  const group = guide?.equipmentGroups?.[0];
  assert.ok(group);

  const { selected, invalid } = comparableSelection(group.productIds.join(','), catalog);
  assert.equal(invalid, false);
  assert.ok(selected.length >= 2);
  assert.deepEqual(selected.map(product => product.id), group.productIds);

  for (const product of selected) {
    assert.notEqual(product.availability, 'unavailable');
    assert.equal(comparisonGroup(product), 'backup-power');
    assert.ok(Number(product.facets.capacityWh) > 0);
    assert.ok(Number(product.facets.power) > 0);
  }
});

test('runtime guide compares standalone batteries with the documented example energy and voltage', () => {
  const guide = guides.find(g => g.slug === 'battery-runtime-calculation');
  const ids = guide?.equipmentGroups?.flatMap(group => group.productIds);
  assert.ok(ids);
  const { selected, invalid } = comparableSelection(ids.join(','), catalog);
  assert.equal(invalid, false);
  assert.deepEqual(selected.map(product => product.id), ids);
  assert.deepEqual(selected.map(product => Number(product.facets.capacityWh)), [1280, 2560]);
  for (const product of selected) {
    assert.equal(comparisonGroup(product), 'lithium-batteries');
    assert.equal(product.technicalSpecs['Nominal voltage'], '12.8 V');
    assert.notEqual(product.availability, 'unavailable');
  }
});

test('marine guide opens the calculator that reproduces the DC house-bank example', () => {
  const guide = guides.find(g => g.slug === 'marine-battery-system');
  assert.equal(guide?.calculator, '/calculators/battery');
  const result = calculateBattery({ loadPowerWatts: 100, backupHours: 20, systemVoltage: 12.8,
    maxDepthOfDischargePercent: 80, inverterEfficiencyPercent: 100 });
  assert.equal(result.minimumNominalWh, 2500);
  assert.equal(result.minimumNominalAh, 195.3125);
});
