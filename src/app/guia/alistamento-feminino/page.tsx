"use client";

import { FormEvent, useState } from "react";

const pdfUrl = "/assets/guias/guia-alistamento-feminino-quartel-digital.pdf";

export default function AlistamentoFemininoGuidePage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const searchParams = new URLSearchParams(window.location.search);
    const payload = {
      name: String(form.get("name") || "").trim(),
      whatsapp: String(form.get("whatsapp") || "").trim(),
      email: String(form.get("email") || "").trim(),
      interest: "alistamento-feminino",
      consent: form.get("consent") === "on",
      source: searchParams.get("utm_source") || "instagram",
      medium: searchParams.get("utm_medium") || "direct",
      campaign: searchParams.get("utm_campaign") || "alistamento-feminino-2027",
      keyword: "GUIA",
    };

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error("Cadastro não concluído");
      setSubmitted(true);
    } catch {
      setError("Não conseguimos liberar o guia agora. Tente novamente em instantes.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#0b0b0b] px-5 py-8 text-zinc-100 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <header className="mb-10 flex items-center justify-between border-b border-white/10 pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#9dd95c]">Quartel Digital</p>
            <p className="mt-1 text-sm text-zinc-400">Guia gratuito · alistamento militar feminino</p>
          </div>
          <span className="rounded-full border border-[#7abf3c]/40 px-3 py-1 text-xs text-[#b6e87e]">2027</span>
        </header>

        {!submitted ? (
          <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#9dd95c]">Alistamento militar feminino</p>
              <h1 className="max-w-2xl text-4xl font-black leading-tight sm:text-6xl">Por onde começar?</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-zinc-300">Receba o guia gratuito com uma visão clara das etapas, prazos, documentos e cuidados iniciais para quem quer entender o alistamento feminino em 2027.</p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {["Quem pode se alistar", "Prazos e documentos", "Como acompanhar as etapas", "Checklist de preparação"].map((item, index) => (
                  <div key={item} className="rounded-xl border border-white/10 bg-white/[0.04] p-4 text-sm text-zinc-200">
                    <span className="mr-2 font-bold text-[#9dd95c]">0{index + 1}</span>{item}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-[#7abf3c]/30 bg-[#121212] p-6 shadow-2xl shadow-black/30 sm:p-8">
              <h2 className="text-2xl font-bold">Liberar meu guia</h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">Preencha seus dados para acessar o PDF completo.</p>
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <label className="block text-sm text-zinc-300">Nome
                  <input required name="name" className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none ring-[#9dd95c] focus:ring-2" placeholder="Seu nome" />
                </label>
                <label className="block text-sm text-zinc-300">WhatsApp
                  <input required name="whatsapp" inputMode="tel" className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none ring-[#9dd95c] focus:ring-2" placeholder="(84) 99999-9999" />
                </label>
                <label className="block text-sm text-zinc-300">E-mail
                  <input required type="email" name="email" className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none ring-[#9dd95c] focus:ring-2" placeholder="voce@email.com" />
                </label>
                <label className="flex gap-3 text-xs leading-relaxed text-zinc-400">
                  <input required type="checkbox" name="consent" className="mt-1 accent-[#7abf3c]" />
                  Aceito receber o material e conteúdos do Quartel Digital. Posso cancelar quando quiser.
                </label>
                {error && <p className="text-sm text-red-300">{error}</p>}
                <button disabled={loading} className="w-full rounded-xl bg-[#7abf3c] px-5 py-4 font-bold text-black transition hover:bg-[#9dd95c] disabled:cursor-wait disabled:opacity-60">
                  {loading ? "Liberando acesso..." : "RECEBER O GUIA GRATUITO"}
                </button>
              </form>
              <p className="mt-4 text-center text-[11px] leading-relaxed text-zinc-500">Material educativo independente. Confirme regras, prazos e procedimentos nos canais oficiais.</p>
            </div>
          </section>
        ) : (
          <section className="space-y-8">
            <div className="rounded-3xl border border-[#7abf3c]/30 bg-[#121212] p-6 sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#9dd95c]">Acesso liberado</p>
              <h1 className="mt-3 text-3xl font-black sm:text-5xl">Seu guia está pronto.</h1>
              <p className="mt-4 max-w-2xl text-zinc-300">Leia online ou baixe o PDF para consultar depois.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={pdfUrl} download className="rounded-xl bg-[#7abf3c] px-5 py-3 font-bold text-black hover:bg-[#9dd95c]">BAIXAR PDF</a>
                <a href="https://quartel.digital/alistamento-militar-feminino" className="rounded-xl border border-[#9dd95c]/50 px-5 py-3 font-bold text-[#b6e87e] hover:bg-[#7abf3c]/10">VER CONTEÚDO NO SITE</a>
              </div>
            </div>
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-white">
              <iframe title="Guia de alistamento militar feminino" src={pdfUrl} className="h-[75vh] min-h-[600px] w-full" />
            </div>
            <div className="rounded-2xl border border-[#7abf3c]/20 bg-[#7abf3c]/[0.06] p-6">
              <h2 className="text-xl font-bold text-[#b6e87e]">Quer se preparar melhor?</h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">O E Agora, Recruta? ajuda você a organizar sua preparação e acompanhar os próximos passos com mais clareza.</p>
              <a href="https://quartel.digital/e-agora-recruta" className="mt-4 inline-flex rounded-xl border border-[#9dd95c]/50 px-4 py-2 text-sm font-bold text-[#b6e87e]">CONHECER O E AGORA, RECRUTA?</a>
            </div>
            <p className="border-t border-white/10 pt-6 text-sm leading-relaxed text-zinc-500">O Quartel Digital é independente e não representa a Marinha, o Exército, a Aeronáutica ou qualquer órgão público. Para regras oficiais, consulte os canais do serviço militar.</p>
          </section>
        )}
      </div>
    </main>
  );
}
