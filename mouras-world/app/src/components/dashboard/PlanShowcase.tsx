"use client";

import Image from "next/image";
import { useState } from "react";
import { ContactOptions } from "@/components/dashboard/ContactOptions";
import {
  getPlan,
  getPlanResourceCount,
  getPlanResources,
  plans,
  previewSlides,
  type PlanCode,
} from "@/lib/members/plan-catalog";

type PlanShowcaseProps = {
  activePlanCode: PlanCode | null;
  accessMessage: string;
  memberName: string;
  memberEmail: string;
};

export function PlanShowcase({
  activePlanCode,
  accessMessage,
  memberName,
  memberEmail,
}: PlanShowcaseProps) {
  const [selectedCode, setSelectedCode] = useState<PlanCode>(
    activePlanCode ?? "free",
  );
  const [activeSlide, setActiveSlide] = useState(0);
  const selectedPlan = getPlan(selectedCode);

  if (!selectedPlan) {
    throw new Error(`Plano inválido no catálogo: ${selectedCode}`);
  }

  const selectedResources = getPlanResources(selectedCode);
  const slide = previewSlides[activeSlide];

  function selectPlan(code: PlanCode) {
    setSelectedCode(code);
    setActiveSlide(0);
  }

  function changeSlide(direction: -1 | 1) {
    setActiveSlide(
      (current) =>
        (current + direction + previewSlides.length) % previewSlides.length,
    );
  }

  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-accent">
        Área do membro
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        Veja o que pode fazer parte da sua jornada
      </h1>
      <p className="mt-4 max-w-3xl text-sm leading-6 text-brand-muted">
        Compare os quatro planos, explore as imagens e confira a lista prevista
        para cada um. A seleção serve apenas para visualizar; não ativa um
        plano nem inicia uma cobrança.
      </p>

      <section
        aria-label="Situação do acesso"
        className="mt-7 rounded-2xl border border-brand-accent/30 bg-brand-card p-5 sm:p-6"
      >
        <p className="text-sm font-semibold leading-6 text-white">
          {accessMessage}
        </p>
        <p className="mt-2 text-sm leading-6 text-brand-muted">
          As imagens são prévias conceituais, não telas de recursos em
          funcionamento. A lista está em validação e nenhum item desta página
          executa ações ou chamadas de IA.
        </p>
      </section>

      <section className="mt-9" aria-labelledby="plans-heading">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-accent">
              Escolha para comparar
            </p>
            <h2
              id="plans-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-white"
            >
              Os quatro planos
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-brand-muted">
            Todos seguem as mesmas categorias; a quantidade de recursos cresce
            de 12 para 55. Estes são valores iniciais e ainda não há checkout
            disponível.
          </p>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {plans.map((plan) => {
            const isSelected = selectedCode === plan.code;
            const isActive = activePlanCode === plan.code;

            return (
              <button
                key={plan.code}
                type="button"
                aria-pressed={isSelected}
                onClick={() => selectPlan(plan.code)}
                className={`min-h-48 rounded-2xl border p-5 text-left transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent ${
                  isSelected
                    ? "border-brand-accent bg-brand-surface shadow-brand"
                    : "border-brand-border bg-brand-card hover:border-brand-accent/60"
                }`}
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="text-lg font-bold text-white">
                    {plan.name}
                  </span>
                  {isActive && (
                    <span className="rounded-full border border-emerald-400/40 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-bold text-emerald-200">
                      Plano atual
                    </span>
                  )}
                  {!isActive && isSelected && (
                    <span className="rounded-full border border-brand-accent/40 bg-brand-primary/15 px-2.5 py-1 text-[11px] font-bold text-brand-accent">
                      Prévia
                    </span>
                  )}
                </span>
                <span className="mt-3 block text-sm font-semibold text-brand-accent">
                  {plan.resourceCount} recursos
                </span>
                <span className="mt-2 block text-sm leading-5 text-brand-muted">
                  {plan.summary}
                </span>
                <span className="mt-4 block text-xs font-semibold text-white">
                  {plan.billing} · {plan.duration}
                </span>
                <span className="mt-1 block text-xs text-brand-muted">
                  {plan.price}
                </span>
                <span className="mt-3 inline-flex min-h-11 items-center text-sm font-bold text-brand-accent">
                  Ver prévia <span aria-hidden="true" className="ml-1">→</span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section
        className="mt-9 rounded-3xl border border-brand-border bg-brand-card p-5 sm:p-7"
        aria-labelledby="selected-plan-heading"
      >
        <div className="flex flex-col gap-4 border-b border-brand-border pb-5 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-accent">
              Prévia do plano selecionado
            </p>
            <h2
              id="selected-plan-heading"
              className="mt-2 text-2xl font-bold text-white"
            >
              {selectedPlan.name}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-brand-muted">
              {selectedPlan.summary}
            </p>
          </div>
          <div className="shrink-0 rounded-xl border border-brand-border bg-brand-surface px-4 py-3">
            <p className="text-2xl font-extrabold text-white">
              {getPlanResourceCount(selectedCode)}
              {" "}
              <span className="text-sm font-semibold text-brand-muted">
                recursos previstos
              </span>
            </p>
            <p className="mt-1 text-xs leading-5 text-brand-muted">
              {selectedPlan.billing} · {selectedPlan.duration}
            </p>
            <p className="mt-1 text-xs text-brand-muted">{selectedPlan.price}</p>
          </div>
        </div>

        <div className="mt-6 grid gap-7 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div>
            <div
              className="overflow-hidden rounded-2xl border border-brand-border bg-[#0A0612]"
              role="region"
              aria-roledescription="carrossel"
              aria-label={`Imagens de prévia do plano ${selectedPlan.name}`}
            >
              <div className="relative aspect-[16/9]">
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  width={960}
                  height={540}
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  unoptimized
                  priority={activeSlide === 0}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  aria-label="Imagem anterior"
                  onClick={() => changeSlide(-1)}
                  className="absolute left-3 top-1/2 flex min-h-11 min-w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
                >
                  <Chevron direction="left" />
                </button>
                <button
                  type="button"
                  aria-label="Próxima imagem"
                  onClick={() => changeSlide(1)}
                  className="absolute right-3 top-1/2 flex min-h-11 min-w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
                >
                  <Chevron direction="right" />
                </button>
              </div>
              <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div aria-live="polite" aria-atomic="true">
                  <p className="text-sm font-bold text-white">{slide.title}</p>
                  <p className="mt-1 text-sm leading-5 text-brand-muted">
                    {slide.description}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {previewSlides.map((item, index) => (
                    <button
                      key={item.src}
                      type="button"
                      aria-label={`Ver imagem ${index + 1}: ${item.title}`}
                      aria-current={index === activeSlide ? "true" : undefined}
                      onClick={() => setActiveSlide(index)}
                      className={`min-h-11 min-w-11 rounded-full border text-xs font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent ${
                        index === activeSlide
                          ? "border-brand-accent bg-brand-primary text-white"
                          : "border-brand-border text-brand-muted hover:border-brand-accent/60 hover:text-white"
                      }`}
                    >
                      {index + 1}
                    </button>
                  ))}
                  <span className="sr-only">
                    Imagem {activeSlide + 1} de {previewSlides.length}
                  </span>
                </div>
              </div>
            </div>
            <p className="mt-3 text-xs leading-5 text-brand-muted">
              Cada imagem é uma ilustração conceitual da categoria; não é uma
              captura de uma ferramenta já disponível.
            </p>
          </div>

          <div>
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-accent">
                  Lista do plano
                </p>
                <h3 className="mt-2 text-xl font-bold text-white">
                  O que está previsto
                </h3>
              </div>
              <span className="rounded-full border border-brand-border px-3 py-1.5 text-xs font-bold text-brand-muted">
                {getPlanResourceCount(selectedCode)} itens
              </span>
            </div>
            <div className="mt-4 space-y-3">
              {selectedResources.map((category) => (
                <section
                  key={category.id}
                  className="rounded-xl border border-brand-border bg-brand-surface/60 p-4"
                  aria-labelledby={`category-${category.id}`}
                >
                  <h4
                    id={`category-${category.id}`}
                    className="text-sm font-bold text-white"
                  >
                    {category.title}
                  </h4>
                  <ul className="mt-3 space-y-3">
                    {category.resources.map((resource) => (
                      <li
                        key={resource.title}
                        className="border-t border-brand-border/70 pt-3 first:border-t-0 first:pt-0"
                      >
                        <p className="text-sm font-semibold text-brand-accent">
                          {resource.title}
                        </p>
                        <p className="mt-1 text-sm leading-5 text-brand-muted">
                          {resource.description}
                        </p>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-3 border-t border-brand-border pt-5 md:grid-cols-2">
          <div className="rounded-xl border border-brand-border bg-brand-surface/60 p-4">
            <h3 className="text-sm font-bold text-white">Calls com o Gabriel</h3>
            <p className="mt-1 text-sm leading-5 text-brand-muted">
              {selectedPlan.calls}. A agenda e o formato serão confirmados antes
              da contratação.
            </p>
          </div>
          <div className="rounded-xl border border-brand-border bg-brand-surface/60 p-4">
            <h3 className="text-sm font-bold text-white">
              APIs externas de IA
            </h3>
            <p className="mt-1 text-sm leading-5 text-brand-muted">
              APIs ilimitadas estão previstas para todos os planos, mas ainda
              estão em desenvolvimento e não estão disponíveis. A liberação
              depende da infraestrutura e da validação dos custos.
            </p>
          </div>
        </div>
      </section>
      <ContactOptions memberName={memberName} memberEmail={memberEmail} />
    </div>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {direction === "left" ? (
        <path d="m15 18-6-6 6-6" />
      ) : (
        <path d="m9 18 6-6-6-6" />
      )}
    </svg>
  );
}
