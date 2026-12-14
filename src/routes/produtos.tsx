import { createFileRoute } from "@tanstack/react-router";
import { PageHero, WhatsCta } from "@/components/site-layout";
import { pageHead } from "@/lib/site";
import pecasPanela from "@/assets/pecas-panela.webp.asset.json";
import copos from "@/assets/copos-liquidificador.webp.asset.json";
import moveis from "@/assets/acessorios-moveis.webp.asset.json";
import churrasqueiras from "@/assets/churrasqueiras.webp.asset.json";
import aspirador from "@/assets/sacos-aspirador.webp.asset.json";
import toalhas from "@/assets/toalhas-mesa.webp.asset.json";
import duchas from "@/assets/duchas-eletrica.webp.asset.json";
import caixas from "@/assets/caixas-isopor.webp.asset.json";

export const Route = createFileRoute("/produtos")({
  head: () =>
    pageHead(
      "/produtos",
      "Produtos e Peças de Reposição | Salto Lar",
      "Veja utilidades domésticas, borrachas de panela, acessórios e peças de reposição na Salto Lar. Consulte opções e fale direto com a equipe.",
    ),
  component: Produtos,
});

const itens = [
  { img: pecasPanela.url, title: "Peças para panela de pressão", text: "Borrachas de vedação, cabos, alças, válvulas e pinos de várias marcas. Também fazemos o conserto." },
  { img: copos.url, title: "Copos de liquidificador", text: "Dezenas de modelos de copo, tampa e lâmina. Traga a base que a gente acha o encaixe." },
  { img: duchas.url, title: "Chuveiros, duchas e elétrica", text: "Resistências, chuveiros, extensões, tomadas e válvulas." },
  { img: aspirador.url, title: "Sacos para aspirador", text: "Para Electrolux e outras marcas." },
  { img: moveis.url, title: "Acessórios para móveis", text: "Pés, rodízios, puxadores e dobradiças." },
  { img: churrasqueiras.url, title: "Churrasqueiras e fogareiros", text: "Grelhas, fogareiros e itens para gás." },
  { img: toalhas.url, title: "Toalhas e plástico de mesa", text: "Plástico de mesa vendido por metro, várias estampas." },
  { img: caixas.url, title: "Caixas de isopor", text: "Do 3 ao 45 litros." },
];

const categorias = [
  { title: "Peças de reposição e borrachas de panela", text: "Confira peças para panela de pressão, liquidificador, chuveiro e aspirador. Envie a marca, o modelo e uma foto para consultar o encaixe correto.", items: itens.slice(0, 4), cta: "Conferir minha peça" },
  { title: "Cozinha e preparo", text: "Churrasqueiras, fogareiros e opções para a mesa. Fale com a equipe para conferir modelos, medidas e disponibilidade.", items: [itens[5], itens[6]], cta: "Consultar itens de cozinha" },
  { title: "Acessórios e utilidades da casa", text: "Pés, rodízios, puxadores e dobradiças para móveis, além de caixas de isopor. Consulte as opções para o que você precisa em casa.", items: [itens[4], itens[7]], cta: "Consultar utilidades" },
];

function Produtos() {
  return (
    <>
      <PageHero eyebrow="Utilidades domésticas em Salto" title="Produtos e Peças de Reposição" text="Como saber se a peça serve? Envie pelo WhatsApp uma foto, a marca e o modelo do produto. Para liquidificadores, você também pode trazer a base à loja. A equipe confere a compatibilidade e a disponibilidade antes de você comprar." />
      <div className="mx-auto max-w-6xl px-5 pt-8"><WhatsCta text="Conferir compatibilidade" /></div>
      {categorias.map((categoria) => (
      <section key={categoria.title} className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="font-display text-3xl font-semibold text-brand-deep">{categoria.title}</h2>
        <p className="mt-4 max-w-3xl text-muted-foreground">{categoria.text}</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categoria.items.map((c) => c && (
            <article key={c.title} className="overflow-hidden rounded-2xl border border-border bg-card">
              <img src={c.img} alt={c.title} loading="lazy" decoding="async" width={768} height={1024} className="aspect-[4/5] w-full object-cover" />
              <div className="p-4">
                <h3 className="font-bold text-brand-deep">{c.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{c.text}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8"><WhatsCta text={categoria.cta} /></div>
      </section>
      ))}
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-4xl px-5 py-14 text-center">
          <h2 className="font-display text-3xl font-semibold">Não achou o que procura?</h2>
          <p className="mt-3 text-primary-foreground/85">Temos muito mais no balcão do que cabe aqui. Pergunte pra gente.</p>
          <div className="mt-6"><WhatsCta text="Perguntar se tem" /></div>
        </div>
      </section>
    </>
  );
}
