import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculatePlanSummary,
  createVipPass,
  filterExclusiveItems,
  validateCheckoutForm,
  type ExclusiveItem,
  type MembershipPlan,
} from './vipLogic';

const sampleItems: ExclusiveItem[] = [
  {
    id: '1',
    title: 'Sessão Privada no Salão Vermelho',
    category: 'bastidores',
    categoryLabel: 'Bastidores',
    duration: '24 min',
    releaseInfo: '18+ · 4K · Novo',
    description: 'Bastidores completos.',
    imageUrl: '/a.jpg',
    imageAlt: 'Salão',
    previewHighlights: ['Abertura', 'Bastidores'],
  },
  {
    id: '2',
    title: 'Transmissão Noturna Exclusiva',
    category: 'ao-vivo',
    categoryLabel: 'Ao Vivo',
    duration: '48 min',
    releaseInfo: '18+ · Ao Vivo',
    description: 'Sessão ao vivo.',
    imageUrl: '/b.jpg',
    imageAlt: 'Transmissão',
    previewHighlights: ['Q&A privado'],
  },
];

const samplePlan: MembershipPlan = {
  id: 'vip-black',
  name: 'VIP Black 18+',
  tagline: 'Acesso integral',
  monthlyPrice: 97,
  annualMonthlyEquivalent: 67,
  features: ['Acervo completo'],
  recommended: true,
};

test('filterExclusiveItems returns all or category-filtered items', () => {
  assert.equal(filterExclusiveItems(sampleItems, 'all').length, 2);
  const liveOnly = filterExclusiveItems(sampleItems, 'ao-vivo');
  assert.equal(liveOnly.length, 1);
  assert.equal(liveOnly[0].id, '2');
});

test('calculatePlanSummary computes annual savings and monthly totals', () => {
  const monthly = calculatePlanSummary(samplePlan, 'monthly');
  assert.equal(monthly.unitMonthly, 97);
  assert.equal(monthly.totalCharge, 97);
  assert.equal(monthly.annualSavings, 0);

  const annual = calculatePlanSummary(samplePlan, 'annual');
  assert.equal(annual.unitMonthly, 67);
  assert.equal(annual.totalCharge, 804);
  assert.equal(annual.annualSavings, 360);
  assert.equal(annual.discountPercent, 31);
});

test('validateCheckoutForm rejects invalid inputs and unconfirmed age', () => {
  const invalid = validateCheckoutForm({
    fullName: 'Jo',
    email: 'invalido',
    whatsapp: '1199',
    isAdultConfirmed: false,
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.whatsapp);
  assert.ok(invalid.errors.isAdultConfirmed);

  const valid = validateCheckoutForm({
    fullName: 'Marina Silva',
    email: 'marina@exemplo.com',
    whatsapp: '(11) 98765-4321',
    isAdultConfirmed: true,
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('createVipPass builds deterministic VIP18 pass code', () => {
  const pass = createVipPass(
    {
      fullName: 'Carlos Mendes',
      email: 'carlos@exemplo.com',
      whatsapp: '11988887777',
      isAdultConfirmed: true,
    },
    samplePlan,
    'annual',
    123456
  );
  assert.equal(pass.passCode, 'VIP18-CM-7456');
  assert.equal(pass.memberName, 'Carlos Mendes');
  assert.equal(pass.planName, 'VIP Black 18+');
});
