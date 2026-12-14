import { createFileRoute } from "@tanstack/react-router";
import { PageHero, WhatsCta } from "@/components/site-layout";
import { CIDADES, pageHead } from "@/lib/site";

export const Route = createFileRoute("/cidades-atendidas")({
  head: () =>
    pageHead(
      "/cidades-atendidas",
      "Cidades Atendidas pela Salto Lar | Utilidades Domésticas e Reposição",
      "Confira as cidades e regiões atendidas pela Salto Lar. Encontre utilidades domésticas, peças de reposição e atendimento direto para a sua casa.",
    ),
  component: Cidades,
});

const detalhes: Record<string, string> = {
  Salto: "Estamos na R. Nove de Julho, 849, no Centro. Consulte utilidades domésticas e peças de reposição ou passe no balcão.",
  Itu: "Está em Itu? Envie uma foto da peça ou diga o que procura. Confirme a disponibilidade antes de visitar nossa loja em Salto.",
  Indaiatuba: "De Indaiatuba, consulte borrachas de panela, copos de liquidificador e outros itens pelo WhatsApp antes de vir.",
  "Porto Feliz": "Clientes de Porto Feliz podem consultar peças de panela, resistências e utilidades para o dia a dia diretamente com a equipe.",
  "Elias Fausto": "Está em Elias Fausto? Mande a foto e o modelo da peça para conferir as opções e combinar a retirada na loja.",
  Cabreúva: "De Cabreúva, fale com a equipe para encontrar peças de reposição e utilidades domésticas. Confira as opções antes de sair de casa.",
};

function Cidades() {
  return (
    <>
      <PageHero eyebrow="Salto e região" title="Cidades Atendidas pela Salto Lar" text="Atendemos na nossa loja em Salto e recebemos clientes das cidades vizinhas. Diga sua cidade e envie uma foto da peça pelo WhatsApp: a equipe confere as opções e a disponibilidade antes de você vir." />
      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="font-display text-3xl font-semibold text-brand-deep">Utilidades domésticas e reposição em Salto e cidades vizinhas</h2>
        <p className="mt-4 max-w-3xl text-muted-foreground">Borrachas de panela, copos de liquidificador, acessórios e itens para casa: consulte diretamente com a equipe, sem precisar fazer a viagem antes de conferir.</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CIDADES.map((c) => (
            <article key={c} className="flex flex-col items-start rounded-2xl border border-border bg-card p-6">
              <h3 className="font-display text-2xl font-semibold text-primary">{c}</h3>
              <p className="mt-2 text-muted-foreground">{detalhes[c]}</p>
              <div className="mt-auto pt-5"><WhatsCta text="Consultar disponibilidade" /></div>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <p className="mb-5 text-muted-foreground">Sua cidade não está na lista? Fale com a gente para consultar o atendimento.</p>
          <WhatsCta text="Falar com a equipe" />
        </div>
      </section>
    </>
  );
}
