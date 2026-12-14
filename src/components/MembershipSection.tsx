import React, { useState } from 'react';
import { Check, Lock, ShieldCheck } from 'lucide-react';
import {
  calculatePlanSummary,
  createVipPass,
  validateCheckoutForm,
  type BillingCycle,
  type CheckoutFieldErrors,
  type MembershipPlan,
  type VipPass,
} from '../utils/vipLogic';

interface MembershipSectionProps {
  plans: MembershipPlan[];
  selectedPlanId: MembershipPlan['id'];
  onSelectPlan: (planId: MembershipPlan['id']) => void;
  activePass: VipPass | null;
  onPassCreated: (pass: VipPass) => void;
  onResetPass: () => void;
}

export const MembershipSection: React.FC<MembershipSectionProps> = ({
  plans,
  selectedPlanId,
  onSelectPlan,
  activePass,
  onPassCreated,
  onResetPass,
}) => {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('annual');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [isAdultConfirmed, setIsAdultConfirmed] = useState(false);
  const [errors, setErrors] = useState<CheckoutFieldErrors>({});

  const selectedPlan = plans.find((p) => p.id === selectedPlanId) ?? plans[0];
  const selectedSummary = calculatePlanSummary(selectedPlan, billingCycle);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateCheckoutForm({
      fullName,
      email,
      whatsapp,
      isAdultConfirmed,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    const newPass = createVipPass(
      { fullName, email, whatsapp, isAdultConfirmed },
      selectedPlan,
      billingCycle
    );
    onPassCreated(newPass);
  };

  return (
    <section id="planos" className="scroll-mt-20 border-t border-rose-200/15 py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#f5d598]">
              Planos de Acesso · Entrada Imediata
            </p>
            <h2
              className="mt-2 font-display text-2xl font-bold text-white md:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Escolha seu passe para a comunidade VIP 18+
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-rose-100/85 md:text-base">
              Liberação automática após a inscrição, com sigilo total na fatura e acesso completo
              aos conteúdos exclusivos.
            </p>
          </div>

          {/* Billing Cycle Toggle */}
          <div
            role="group"
            aria-label="Periodicidade da assinatura"
            className="flex items-center gap-1 rounded-lg border border-rose-200/20 bg-[#360308] p-1 self-start md:self-auto"
          >
            <button
              type="button"
              onClick={() => setBillingCycle('monthly')}
              aria-pressed={billingCycle === 'monthly'}
              className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                billingCycle === 'monthly'
                  ? 'bg-[#f5d598] text-[#2b0308]'
                  : 'text-rose-100/80 hover:text-white'
              }`}
            >
              Mensal
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle('annual')}
              aria-pressed={billingCycle === 'annual'}
              className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                billingCycle === 'annual'
                  ? 'bg-[#f5d598] text-[#2b0308]'
                  : 'text-rose-100/80 hover:text-white'
              }`}
            >
              Anual · 33% off
            </button>
          </div>
        </div>

        {/* Plans + Checkout Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* 2 Membership Plans */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            {plans.map((plan) => {
              const summary = calculatePlanSummary(plan, billingCycle);
              const isSelected = plan.id === selectedPlanId;

              return (
                <div
                  key={plan.id}
                  className={`flex flex-col justify-between rounded-xl border p-6 transition-colors ${
                    isSelected
                      ? 'border-[#f5d598] bg-[#45050c]'
                      : 'border-rose-200/15 bg-[#360308]/90'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-medium text-[#f5d598]">
                        {plan.recommended ? 'Mais escolhido · 18+' : 'Acesso essencial · 18+'}
                      </p>
                      {isSelected ? (
                        <span className="text-xs font-semibold text-white">Selecionado</span>
                      ) : null}
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-bold text-white">
                      {plan.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-rose-100/80">{plan.tagline}</p>

                    <div className="mt-6 border-y border-rose-200/15 py-5">
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-display text-3xl font-bold text-white tabular-nums">
                          {summary.formattedUnitMonthly}
                        </span>
                        <span className="text-xs text-rose-200/80">/mês</span>
                      </div>
                      {billingCycle === 'annual' ? (
                        <p className="mt-1.5 text-xs text-[#f5d598] tabular-nums">
                          Cobrança anual de {summary.formattedTotalCharge} · Economia de{' '}
                          {summary.formattedAnnualSavings}
                        </p>
                      ) : (
                        <p className="mt-1.5 text-xs text-rose-200/75">
                          Renovação mensal sem fidelidade
                        </p>
                      )}
                    </div>

                    <ul className="mt-5 space-y-3 text-sm text-rose-50/90">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#f5d598]"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPlan(plan.id)}
                    aria-pressed={isSelected}
                    className={`mt-7 w-full rounded-md px-4 py-3 text-sm font-bold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      isSelected
                        ? 'bg-[#f5d598] text-[#2b0308] hover:bg-[#fbe6bd]'
                        : 'border border-rose-200/30 bg-transparent text-white hover:bg-rose-950/70'
                    }`}
                  >
                    {isSelected ? `Plano ${plan.name} ativo` : `Escolher ${plan.name}`}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Right: Interactive Registration / VIP Pass */}
          <div className="rounded-xl border border-rose-200/20 bg-[#320307] p-6 md:p-8 lg:col-span-5">
            {activePass ? (
              <div data-testid="vip-pass-confirmation" className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#f5d598]">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    <span>Inscrição VIP Confirmada</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">
                    Bem-vindo(a), {activePass.memberName}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-rose-100/85">
                    Seu acesso à comunidade exclusiva 18+ foi reservado. Enviamos as instruções de
                    entrada para <strong className="text-white">{activePass.email}</strong>.
                  </p>

                  <div className="mt-6 divide-y divide-rose-200/15 border-y border-rose-200/15">
                    <div className="flex items-center justify-between py-3 text-xs text-rose-200/80">
                      <span>Código do Passe</span>
                      <span className="font-mono font-bold text-[#f5d598]" data-testid="vip-pass-code">
                        {activePass.passCode}
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-3 text-xs text-rose-200/80">
                      <span>Plano Ativado</span>
                      <span className="font-semibold text-white">{activePass.planName}</span>
                    </div>
                    <div className="flex items-center justify-between py-3 text-xs text-rose-200/80">
                      <span>Valor Selecionado</span>
                      <span className="font-semibold text-white tabular-nums">
                        {activePass.formattedTotal}
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-3 text-xs text-rose-200/80">
                      <span>Status</span>
                      <span className="font-semibold text-[#f5d598]">{activePass.activatedAt}</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onResetPass}
                  className="mt-6 w-full rounded-md border border-rose-200/30 px-4 py-2.5 text-xs font-semibold text-rose-100 transition-colors hover:bg-rose-950 cursor-pointer"
                >
                  Alterar dados ou escolher outro plano
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="border-b border-rose-200/15 pb-4">
                  <p className="text-xs font-medium text-[#f5d598]">
                    Resumo: {selectedPlan.name} ·{' '}
                    <span className="tabular-nums">{selectedSummary.formattedUnitMonthly}/mês</span>
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-white">
                    Liberar seu acesso VIP agora
                  </h3>
                </div>

                <div>
                  <label htmlFor="vip-fullname" className="block text-xs font-medium text-rose-100">
                    Nome completo
                  </label>
                  <input
                    id="vip-fullname"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Seu nome"
                    className="mt-1.5 w-full rounded-md border border-rose-200/25 bg-[#230205] px-3.5 py-2.5 text-sm text-white placeholder:text-rose-200/40 focus:border-[#f5d598] focus:outline-none"
                  />
                  {errors.fullName ? (
                    <p role="alert" className="mt-1 text-xs text-[#ffd0c7]">
                      {errors.fullName}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="vip-email" className="block text-xs font-medium text-rose-100">
                    E-mail para receber o acesso
                  </label>
                  <input
                    id="vip-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="voce@exemplo.com"
                    className="mt-1.5 w-full rounded-md border border-rose-200/25 bg-[#230205] px-3.5 py-2.5 text-sm text-white placeholder:text-rose-200/40 focus:border-[#f5d598] focus:outline-none"
                  />
                  {errors.email ? (
                    <p role="alert" className="mt-1 text-xs text-[#ffd0c7]">
                      {errors.email}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="vip-whatsapp" className="block text-xs font-medium text-rose-100">
                    WhatsApp com DDD
                  </label>
                  <input
                    id="vip-whatsapp"
                    type="tel"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="(11) 99999-9999"
                    className="mt-1.5 w-full rounded-md border border-rose-200/25 bg-[#230205] px-3.5 py-2.5 text-sm text-white placeholder:text-rose-200/40 focus:border-[#f5d598] focus:outline-none"
                  />
                  {errors.whatsapp ? (
                    <p role="alert" className="mt-1 text-xs text-[#ffd0c7]">
                      {errors.whatsapp}
                    </p>
                  ) : null}
                </div>

                <label className="flex cursor-pointer items-start gap-2.5 pt-1">
                  <input
                    type="checkbox"
                    checked={isAdultConfirmed}
                    onChange={(e) => setIsAdultConfirmed(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[#f5d598]"
                  />
                  <span className="text-xs leading-relaxed text-rose-100/85">
                    Confirmo que tenho 18 anos ou mais e aceito os termos da comunidade VIP.
                  </span>
                </label>
                {errors.isAdultConfirmed ? (
                  <p role="alert" className="text-xs text-[#ffd0c7]">
                    {errors.isAdultConfirmed}
                  </p>
                ) : null}

                <button
                  type="submit"
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#f5d598] px-5 py-3.5 text-sm font-bold text-[#2b0308] shadow-md transition-colors hover:bg-[#fbe6bd] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Lock className="h-4 w-4" aria-hidden="true" />
                  <span>Confirmar Acesso VIP 18+</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
