export type ContentCategory = 'all' | 'bastidores' | 'ao-vivo' | 'acervo';

export type BillingCycle = 'monthly' | 'annual';

export interface ExclusiveItem {
  id: string;
  title: string;
  category: Exclude<ContentCategory, 'all'>;
  categoryLabel: string;
  duration: string;
  releaseInfo: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  previewHighlights: string[];
  isFeatured?: boolean;
}

export interface MembershipPlan {
  id: 'essencial' | 'vip-black';
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualMonthlyEquivalent: number;
  features: string[];
  recommended?: boolean;
}

export interface CheckoutFormInput {
  fullName: string;
  email: string;
  whatsapp: string;
  isAdultConfirmed: boolean;
}

export interface CheckoutFieldErrors {
  fullName?: string;
  email?: string;
  whatsapp?: string;
  isAdultConfirmed?: string;
}

export interface CheckoutValidationResult {
  valid: boolean;
  errors: CheckoutFieldErrors;
}

export interface VipPass {
  passCode: string;
  memberName: string;
  email: string;
  planName: string;
  billingCycle: BillingCycle;
  formattedTotal: string;
  activatedAt: string;
}

export function filterExclusiveItems(
  items: ExclusiveItem[],
  category: ContentCategory
): ExclusiveItem[] {
  if (category === 'all') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

export function formatBrl(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function calculatePlanSummary(plan: MembershipPlan, billingCycle: BillingCycle) {
  const unitMonthly =
    billingCycle === 'annual' ? plan.annualMonthlyEquivalent : plan.monthlyPrice;
  const totalCharge =
    billingCycle === 'annual' ? plan.annualMonthlyEquivalent * 12 : plan.monthlyPrice;
  const annualSavings =
    billingCycle === 'annual'
      ? (plan.monthlyPrice - plan.annualMonthlyEquivalent) * 12
      : 0;
  const discountPercent =
    billingCycle === 'annual'
      ? Math.round(((plan.monthlyPrice - plan.annualMonthlyEquivalent) / plan.monthlyPrice) * 100)
      : 0;

  return {
    unitMonthly,
    totalCharge,
    annualSavings,
    discountPercent,
    formattedUnitMonthly: formatBrl(unitMonthly),
    formattedTotalCharge: formatBrl(totalCharge),
    formattedAnnualSavings: formatBrl(annualSavings),
  };
}

export function validateCheckoutForm(input: CheckoutFormInput): CheckoutValidationResult {
  const errors: CheckoutFieldErrors = {};
  const trimmedName = input.fullName.trim();
  const trimmedEmail = input.email.trim();
  const digitsPhone = input.whatsapp.replace(/\D/g, '');

  if (trimmedName.length < 3) {
    errors.fullName = 'Informe seu nome completo (mínimo 3 caracteres).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Digite um e-mail válido para receber seu acesso.';
  }

  if (digitsPhone.length < 10 || digitsPhone.length > 13) {
    errors.whatsapp = 'Informe um WhatsApp válido com DDD (10 ou 11 dígitos).';
  }

  if (!input.isAdultConfirmed) {
    errors.isAdultConfirmed =
      'Você precisa confirmar que tem 18 anos ou mais para ingressar na comunidade.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function createVipPass(
  input: CheckoutFormInput,
  plan: MembershipPlan,
  billingCycle: BillingCycle,
  seed = Date.now()
): VipPass {
  const summary = calculatePlanSummary(plan, billingCycle);
  const codeSuffix = String(Math.abs(seed) % 9000 + 1000);
  const initials = input.fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? 'V')
    .join('');

  return {
    passCode: `VIP18-${initials || 'CP'}-${codeSuffix}`,
    memberName: input.fullName.trim(),
    email: input.email.trim(),
    planName: plan.name,
    billingCycle,
    formattedTotal: summary.formattedTotalCharge,
    activatedAt: 'Acesso imediato liberado',
  };
}
