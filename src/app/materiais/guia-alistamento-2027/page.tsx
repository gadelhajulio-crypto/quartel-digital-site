"use client";

import { FormEvent, useState } from "react";

const steps = [
  "Alistamento dentro do prazo oficial",
  "Seleção e avaliação",
  "Designação e seleção complementar",
  "Incorporação, quando convocado",
];

export default function GuiaAlistamento2027Page() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const payload = {
      name: String(form.get("name") || "").trim(),
      whatsapp: String(form.get("whatsapp") || "").trim(),
      email: String(form.get("email") || "").trim(),
      interest: String(form.get("interest") || "").trim(),
      consent: form.get("consent") === "on",
      source: "instagram",
      campaign: "alistamento-2027",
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
      setError("Não conseguimos concluir agora. Tente novamente em instantes.");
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
            <p className="mt-1 text-sm text-zinc-400">Vida Militar · material educativo independente</p>
          </div>
          <span className="rounded-full border border-[#7abf3c]/40 px-3 py-1 text-xs text-[#b6e87e]">GUIA GRATUITO</span>
        </header>

        <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#9dd95c]">Alistamento Militar 2027</p>
            <h1 className="max-w-2xl text-4xl font-black leading-tight sm:text-6xl">Saiba o que fazer antes de começar o seu alistamento.</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-zinc-300">Receba gratuitamente o guia com prazos, documentos, etapas e orientações iniciais para homens e mulheres.</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {steps.map((step, index) => <div key={step} className="rounded-xl border border-white/10 bg-white/[0.04] p-4 text-sm text-zinc-200"><span className="mr-2 font-bold text-[#9dd95c]">0{index + 1}</span>{step}</div>)}
            </div>
          </div>

          <div className="rounded-3xl border border-[#7abf3c]/30 bg-[#121212] p-6 shadow-2xl shadow-black/30 sm:p-8">
            {!submitted ? <>
              <h2 className="text-2xl font-bold">Onde devemos enviar seu acesso?</h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">Preencha os dados abaixo. O guia será liberado logo após o cadastro.</p>
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <label className="block text-sm text-zinc-300">Nome<input required name="name" className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none ring-[#9dd95c] focus:ring-2" placeholder="Seu nome" /></label>
                <label className="block text-sm text-zinc-300">WhatsApp<input required name="whatsapp" inputMode="tel" className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none ring-[#9dd95c] focus:ring-2" placeholder="(84) 99999-9999" /></label>
                <label className="block text-sm text-zinc-300">E-mail<input required type="email" name="email" className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none ring-[#9dd95c] focus:ring-2" placeholder="voce@email.com" /></label>
                <label className="block text-sm text-zinc-300">Seu interesse<select required name="interest" defaultValue="" className="mt-2 w-full rounded-xl border border-white/10 bg-[#171717] px-4 py-3 text-white outline-none ring-[#9dd95c] focus:ring-2"><option value="" disabled>Selecione uma opção</option><option value="feminino">Alistamento feminino</option><option value="masculino">Alistamento masculino</option><option value="ambos">Quero entender os dois</option></select></label>
                <label className="flex gap-3 text-xs leading-relaxed text-zinc-400"><input required type="checkbox" name="consent" className="mt-1 accent-[#7abf3c]" />Aceito receber o material e conteúdos do Quartel Digital. Posso cancelar quando quiser.</label>
                {error && <p className="text-sm text-red-300">{error}</p>}
                <button disabled={loading} className="w-full rounded-xl bg-[#7abf3c] px-5 py-4 font-bold text-black transition hover:bg-[#9dd95c] disabled:cursor-wait disabled:opacity-60">{loading ? "Liberando acesso..." : "RECEBER O GUIA GRATUITO"}</button>
              </form>
              <p className="mt-4 text-center text-[11px] leading-relaxed text-zinc-500">Material educativo independente. Confirme prazos e procedimentos nos canais oficiais.</p>
            </> : <div className="text-center"><div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#7abf3c] text-2xl text-black">✓</div><h2 className="mt-5 text-2xl font-bold">Cadastro confirmado</h2><p className="mt-3 text-zinc-300">Seu guia está liberado. Salve esta página e confira também o seu e-mail.</p><a href="#conteudo" className="mt-6 inline-flex rounded-xl bg-[#7abf3c] px-5 py-3 font-bold text-black">ABRIR O GUIA</a></div>}
          </div>
        </section>

        {submitted && <section id="conteudo" className="mt-16 rounded-3xl border border-white/10 bg-[#121212] p-6 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#9dd95c]">Conteúdo do guia</p>
          <h2 className="mt-3 text-3xl font-bold">O que você precisa entender primeiro</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <article className="rounded-2xl border border-white/10 bg-black/20 p-5"><span className="text-sm font-bold text-[#9dd95c]">01</span><h3 className="mt-3 text-xl font-bold">Prazo e documentos</h3><p className="mt-2 text-sm leading-relaxed text-zinc-400">Tenha em mãos documento de identificação, CPF e comprovantes solicitados. Confira o período no canal oficial antes de iniciar.</p></article>
            <article className="rounded-2xl border border-white/10 bg-black/20 p-5"><span className="text-sm font-bold text-[#9dd95c]">02</span><h3 className="mt-3 text-xl font-bold">Etapas seguintes</h3><p className="mt-2 text-sm leading-relaxed text-zinc-400">Depois do alistamento podem ocorrer seleção, designação, seleção complementar e incorporação, conforme o caso.</p></article>
            <article className="rounded-2xl border border-white/10 bg-black/20 p-5"><span className="text-sm font-bold text-[#9dd95c]">03</span><h3 className="mt-3 text-xl font-bold">Alistamento feminino</h3><p className="mt-2 text-sm leading-relaxed text-zinc-400">Para mulheres, o alistamento inicial é voluntário. Após a incorporação, passam a valer os deveres do serviço militar.</p></article>
          </div>
          <div className="mt-8 rounded-2xl border border-[#7abf3c]/20 bg-[#7abf3c]/[0.06] p-5"><h3 className="font-bold text-[#b6e87e]">Checklist antes de começar</h3><ul className="mt-3 grid gap-2 text-sm text-zinc-300 sm:grid-cols-2"><li>□ Separe seus documentos</li><li>□ Confirme o prazo oficial</li><li>□ Escolha um e-mail que você acessa</li><li>□ Anote protocolos e convocações</li></ul></div>
          <a href="https://alistamento.eb.mil.br/" target="_blank" rel="noreferrer" className="mt-8 inline-flex rounded-xl border border-[#9dd95c]/50 px-5 py-3 text-sm font-bold text-[#b6e87e] transition hover:bg-[#7abf3c]/10">CONSULTAR O PORTAL OFICIAL ↗</a>
          <p className="mt-8 border-t border-white/10 pt-6 text-sm leading-relaxed text-zinc-400">O Quartel Digital é independente e não representa a Marinha, o Exército, a Aeronáutica ou qualquer órgão público. Para regras oficiais, consulte o portal do serviço militar.</p>
        </section>}
      </div>
    </main>
  );
}
