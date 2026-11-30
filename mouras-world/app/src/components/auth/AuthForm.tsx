"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import {
  signInAction,
  signUpAction,
  type AuthFormState,
} from "@/app/actions/auth";

const initialState: AuthFormState = {};

type AuthFormProps = {
  mode: "signup" | "signin";
};

export function AuthForm({ mode }: AuthFormProps) {
  const action = mode === "signup" ? signUpAction : signInAction;
  const [state, formAction, isPending] = useActionState(action, initialState);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const isSignup = mode === "signup";

  return (
    <form action={formAction} className="space-y-5">
      {isSignup && (
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-semibold text-white">
            Nome
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            minLength={2}
            className="w-full rounded-xl border border-brand-border bg-brand-card px-4 py-3 text-white outline-none transition placeholder:text-brand-muted/70 focus:border-brand-accent"
          />
        </div>
      )}
      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-semibold text-white">
          E-mail
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="w-full rounded-xl border border-brand-border bg-brand-card px-4 py-3 text-white outline-none transition placeholder:text-brand-muted/70 focus:border-brand-accent"
        />
      </div>
      <div>
        <label htmlFor="password" className="mb-2 block text-sm font-semibold text-white">
          Senha
        </label>
        <div className="relative">
          <input
            id="password"
            name="password"
            type={isPasswordVisible ? "text" : "password"}
            autoComplete={isSignup ? "new-password" : "current-password"}
            required
            minLength={isSignup ? 8 : undefined}
            className="w-full rounded-xl border border-brand-border bg-brand-card py-3 pl-4 pr-14 text-white outline-none transition placeholder:text-brand-muted/70 focus:border-brand-accent"
          />
          <button
            type="button"
            aria-label={isPasswordVisible ? "Ocultar senha" : "Mostrar senha"}
            aria-pressed={isPasswordVisible}
            aria-controls="password"
            onClick={() => setIsPasswordVisible((visible) => !visible)}
            className="absolute inset-y-0 right-1 my-auto flex h-11 w-11 items-center justify-center rounded-lg text-brand-muted transition hover:bg-brand-surface hover:text-white focus-visible:outline-2 focus-visible:outline-brand-accent"
          >
            {isPasswordVisible ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-5 w-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8M9.9 5.2A10.7 10.7 0 0112 5c6.3 0 9.8 7 9.8 7a14.8 14.8 0 01-3 3.8M6.2 6.2C3.6 8 2.2 12 2.2 12s3.5 7 9.8 7c1.4 0 2.7-.4 3.8-1"
                />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-5 w-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.2 12s3.5-7 9.8-7 9.8 7 9.8 7-3.5 7-9.8 7-9.8-7-9.8-7z"
                />
                <circle cx="12" cy="12" r="3" />
              </svg>
            )}
          </button>
        </div>
        {isSignup && (
          <p className="mt-2 text-xs text-brand-muted">
            Use pelo menos 8 caracteres.
          </p>
        )}
      </div>

      {state.error && (
        <p role="alert" className="rounded-lg border border-red-400/30 bg-red-500/10 p-3 text-sm text-red-200">
          {state.error}
        </p>
      )}
      {state.notice && (
        <p role="status" className="rounded-lg border border-brand-accent/30 bg-brand-primary/10 p-3 text-sm text-brand-accent">
          {state.notice}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="min-h-12 w-full rounded-xl bg-gradient-to-r from-brand-primary to-brand-accent-glow px-5 py-3 font-bold text-white shadow-brand transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending
          ? "Aguarde..."
          : isSignup
            ? "Criar conta"
            : "Entrar"}
      </button>

      <p className="text-center text-sm text-brand-muted">
        {isSignup ? "Já tem uma conta?" : "Ainda não tem uma conta?"}{" "}
        <Link
          href={isSignup ? "/entrar" : "/cadastro"}
          className="font-semibold text-brand-accent underline-offset-4 hover:underline"
        >
          {isSignup ? "Entrar" : "Criar conta"}
        </Link>
      </p>
    </form>
  );
}
