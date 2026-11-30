import React from "react";
import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import { Logo } from "@/components/Logo";
import { LEGAL_UPDATED, PROVIDER } from "@/lib/legal";

/** Wspólny układ stron prawnych (regulamin, polityka prywatności) – ten sam wygląd co dotąd. */
export function LegalShell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen w-full bg-[#090d16] text-slate-100 antialiased selection:bg-slate-700 selection:text-white">
      <main className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 py-8 sm:py-12 space-y-10">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 rounded-xl border border-slate-700 bg-[#0e1424] px-5 py-3 text-base font-bold text-slate-200 hover:bg-slate-800 hover:text-white transition shadow-sm"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Wróć do strony głównej</span>
          </Link>

          <div className="mt-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 border-b border-slate-800 pb-8">
            <div className="min-w-0 flex-1">
              <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">{title}</h1>
              <p className="mt-2 text-base sm:text-lg text-slate-300">
                Serwis Puls Wyborczy (<strong>pulswyborczy.pl</strong>) • Ostatnia aktualizacja: {LEGAL_UPDATED}
              </p>
            </div>
            <div className="shrink-0 self-start lg:self-center">
              <Logo size="md" withLink={false} />
            </div>
          </div>
        </div>

        <div className="space-y-8 text-base sm:text-lg lg:text-xl leading-relaxed text-slate-200">{children}</div>

        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-base text-slate-300">
          <span className="flex gap-5">
            <Link href="/regulamin" className="underline underline-offset-4 hover:text-white">
              Regulamin
            </Link>
            <Link href="/polityka-prywatnosci" className="underline underline-offset-4 hover:text-white">
              Polityka prywatności
            </Link>
          </span>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-5 py-2.5 font-bold text-white hover:bg-slate-700 transition"
          >
            <span>Wróć do strony głównej</span>
            <ArrowLeft className="h-4 w-4 rotate-180" />
          </Link>
        </div>
      </main>
    </div>
  );
}

/** Jedna sekcja dokumentu – karta z nagłówkiem (opcjonalnie z ikoną). */
export function LegalCard({ title, icon, children }: { title: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-slate-800 bg-[#0e1424] p-6 sm:p-10 shadow-md space-y-4">
      <div className="flex items-center gap-3 text-white font-extrabold text-xl sm:text-2xl">
        {icon}
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  );
}

export function LegalList({ children }: { children: React.ReactNode }) {
  return <ul className="list-disc list-inside space-y-2.5 pl-2 text-slate-200">{children}</ul>;
}

/** Pełne dane usługodawcy i administratora (art. 5 ust. 2 u.ś.u.d.e., art. 13 RODO). */
export function ProviderBox() {
  return (
    <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-5 space-y-1">
      <p className="font-bold text-white">{PROVIDER.name}</p>
      <p>
        {PROVIDER.street}, {PROVIDER.postalCity}
      </p>
      <p>
        e-mail:{" "}
        <a href={`mailto:${PROVIDER.email}`} className="underline hover:text-white">
          {PROVIDER.email}
        </a>
      </p>
      <p>
        tel.:{" "}
        <a href={PROVIDER.phoneHref} className="underline hover:text-white">
          {PROVIDER.phone}
        </a>
      </p>
    </div>
  );
}

/** Przycisk z adresem e-mail – jak dotąd w polityce. */
export function MailButton() {
  return (
    <a
      href={`mailto:${PROVIDER.email}`}
      className="inline-flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-800 px-5 py-3 font-mono text-base sm:text-lg font-bold text-white hover:bg-slate-700 transition"
    >
      <Mail className="h-5 w-5 text-emerald-400" />
      <span>{PROVIDER.email}</span>
    </a>
  );
}
