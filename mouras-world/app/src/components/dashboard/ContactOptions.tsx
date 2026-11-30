"use client";

import { useState, type FormEvent } from "react";

const businessWhatsApp = "5511939318424";

const interests = [
  { value: "partnership", label: "Quero conversar sobre parceria" },
  { value: "website", label: "Quero um site para meu negócio" },
  { value: "google", label: "Quero melhorar minha presença no Google" },
  { value: "automation", label: "Quero uma automação ou outro projeto" },
] as const;

const squads = [
  "Comercial e vendas",
  "Desenvolvimento",
  "Design e identidade",
  "Suporte e atendimento",
  "Inovação e IA",
];

type ContactOptionsProps = {
  memberName: string;
  memberEmail: string;
};

export function ContactOptions({
  memberName,
  memberEmail,
}: ContactOptionsProps) {
  const [interest, setInterest] =
    useState<(typeof interests)[number]["value"]>("website");
  const isPartnership = interest === "partnership";

  function openWhatsApp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const readValue = (name: string) => {
      const value = formData.get(name);
      return typeof value === "string" ? value.trim() : "";
    };
    const selectedInterest = interests.find((item) => item.value === interest);
    const fields: Array<[string, string]> = [];
    const addField = (label: string, value: string) => {
      if (value) fields.push([label, value]);
    };
    addField("Nome", readValue("name"));
    addField("E-mail", readValue("email"));
    addField("Meu WhatsApp", readValue("whatsapp"));
    addField("Interesse", selectedInterest?.label ?? "");
    addField("Esquadrão", isPartnership ? readValue("squad") : "");
    addField("Site ou perfil atual", readValue("currentSite"));
    addField("Ideia ou necessidade", readValue("details"));

    const message = [
      "Olá, Gabriel! Vim pela Mouras-World.",
      ...fields.map(([label, value]) => `${label}: ${value}`),
    ].join("\n");
    const url = `https://wa.me/${businessWhatsApp}?text=${encodeURIComponent(message)}`;

    window.location.assign(url);
  }

  return (
    <section
      id="contato"
      className="mt-10 rounded-3xl border border-brand-border bg-brand-card p-5 sm:p-7"
      aria-labelledby="contact-options-heading"
    >
      <div className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-accent">
          Outros caminhos
        </p>
        <h2
          id="contact-options-heading"
          className="mt-2 text-2xl font-bold tracking-tight text-white"
        >
          Parceria ou projeto próprio
        </h2>
        <p className="mt-2 text-sm leading-6 text-brand-muted">
          Escolha o assunto e conte sua ideia. Não precisa escolher um plano
          para falar sobre parceria, site, Google ou automação.
        </p>
      </div>

      <form onSubmit={openWhatsApp} className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-2 block text-sm font-semibold text-white"
          >
            Nome
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            defaultValue={memberName}
            required
            minLength={2}
            className="min-h-12 w-full rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-white outline-none transition focus:border-brand-accent"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-2 block text-sm font-semibold text-white"
          >
            E-mail
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            defaultValue={memberEmail}
            required
            className="min-h-12 w-full rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-white outline-none transition focus:border-brand-accent"
          />
        </div>

        <div>
          <label
            htmlFor="contact-whatsapp"
            className="mb-2 block text-sm font-semibold text-white"
          >
            Seu WhatsApp
          </label>
          <input
            id="contact-whatsapp"
            name="whatsapp"
            type="tel"
            autoComplete="tel"
            required
            placeholder="(DDD) 99999-9999"
            className="min-h-12 w-full rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-white outline-none transition placeholder:text-brand-muted/70 focus:border-brand-accent"
          />
        </div>

        <div>
          <label
            htmlFor="contact-interest"
            className="mb-2 block text-sm font-semibold text-white"
          >
            Como podemos conversar?
          </label>
          <select
            id="contact-interest"
            name="interest"
            value={interest}
            onChange={(event) => {
              const selected = interests.find(
                (item) => item.value === event.currentTarget.value,
              );
              if (selected) {
                setInterest(selected.value);
              }
            }}
            className="min-h-12 w-full rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-white outline-none transition focus:border-brand-accent"
          >
            {interests.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        {isPartnership && (
          <div className="sm:col-span-2">
            <label
              htmlFor="contact-squad"
              className="mb-2 block text-sm font-semibold text-white"
            >
              Qual esquadrão combina com você?
            </label>
            <select
              id="contact-squad"
              name="squad"
              required
              className="min-h-12 w-full rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-white outline-none transition focus:border-brand-accent"
            >
              <option value="">Selecione uma área</option>
              {squads.map((squad) => (
                <option key={squad} value={squad}>
                  {squad}
                </option>
              ))}
            </select>
          </div>
        )}

        {!isPartnership && (
          <div className="sm:col-span-2">
            <label
              htmlFor="contact-site"
              className="mb-2 block text-sm font-semibold text-white"
            >
              Site ou perfil atual <span className="text-brand-muted">(opcional)</span>
            </label>
            <input
              id="contact-site"
              name="currentSite"
              type="url"
              placeholder="https://"
              className="min-h-12 w-full rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-white outline-none transition placeholder:text-brand-muted/70 focus:border-brand-accent"
            />
          </div>
        )}

        <div className="sm:col-span-2">
          <label
            htmlFor="contact-details"
            className="mb-2 block text-sm font-semibold text-white"
          >
            {isPartnership ? "Conte um pouco sobre você e sua ideia" : "O que você quer criar ou melhorar?"}
          </label>
          <textarea
            id="contact-details"
            name="details"
            rows={4}
            required
            minLength={10}
            className="w-full rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-white outline-none transition focus:border-brand-accent"
            placeholder={
              isPartnership
                ? "Conte como gostaria de colaborar com a Mouras-World."
                : "Por exemplo: um site para meu negócio, aparecer melhor no Google ou automatizar uma rotina."
            }
          />
        </div>

        <div className="sm:col-span-2">
          <button
            type="submit"
            className="min-h-12 w-full rounded-xl bg-gradient-to-r from-brand-primary to-brand-accent-glow px-5 py-3 font-bold text-white shadow-brand transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
          >
            Continuar no WhatsApp
          </button>
          <p className="mt-3 text-xs leading-5 text-brand-muted">
            O WhatsApp abrirá com uma mensagem pronta. Você revisa e toca em
            “Enviar” para iniciar a conversa. Não informe sua senha; seus dados
            não serão exibidos publicamente.
          </p>
        </div>
      </form>
    </section>
  );
}
