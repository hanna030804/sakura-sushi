import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUpRight,
  Clock3,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import heroImage from "@/assets/sakura-hero.jpg";
import sashimiImage from "@/assets/sashimi-premium.jpg";
import combinadoImage from "@/assets/combinado-especial.jpg";
import temakiImage from "@/assets/temaki-artesanal.jpg";
import interiorImage from "@/assets/sakura-interior.jpg";
import chefImage from "@/assets/chef-detail.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sakura Sushi | Gastronomia Japonesa Premium" },
      {
        name: "description",
        content:
          "Alta gastronomia japonesa em São Paulo, com ingredientes selecionados, tradição familiar e uma experiência omakase inesquecível.",
      },
      { property: "og:title", content: "Sakura Sushi | Gastronomia Japonesa Premium" },
      {
        property: "og:description",
        content: "Tradição japonesa, sabor incomparável. Reserve sua experiência no Sakura Sushi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const specialties = [
  {
    image: sashimiImage,
    title: "Sashimi Premium",
    description: "Cortes nobres selecionados diariamente, servidos em sua forma mais pura.",
  },
  {
    image: combinadoImage,
    title: "Combinado Especial",
    description: "Uma composição autoral de texturas, sabores e técnicas tradicionais.",
  },
  {
    image: temakiImage,
    title: "Temaki Artesanal",
    description: "Alga crocante, arroz no ponto e ingredientes preparados no momento.",
  },
];

const gallery = [
  { image: sashimiImage, alt: "Sashimi de atum e salmão no Sakura Sushi", className: "md:col-span-2 md:row-span-2" },
  { image: chefImage, alt: "Chef japonês preparando atum fresco", className: "" },
  { image: temakiImage, alt: "Temaki artesanal com ovas e atum", className: "" },
  { image: combinadoImage, alt: "Combinado especial de sushi", className: "md:col-span-2" },
  { image: interiorImage, alt: "Balcão intimista do Sakura Sushi", className: "" },
  { image: heroImage, alt: "Seleção de niguiris preparados no balcão", className: "" },
];

function BrandMark() {
  return (
    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-brand/50 text-lg text-brand" aria-hidden="true">
      桜
    </span>
  );
}

function Index() {
  const whatsappUrl =
    "https://wa.me/?text=Ol%C3%A1%2C%20gostaria%20de%20fazer%20uma%20reserva%20no%20Sakura%20Sushi.";

  return (
    <main className="overflow-hidden bg-background text-foreground">
      <section id="inicio" className="relative min-h-[92svh] border-b border-border">
        <img
          src={heroImage}
          alt="Niguiris artesanais no balcão do Sakura Sushi"
          width={1920}
          height={1088}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[68%_center]"
        />
        <div className="absolute inset-0 bg-hero-overlay" />

        <header className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-5 px-5 py-6 sm:px-8 lg:px-12">
          <a href="#inicio" className="flex min-w-0 items-center gap-3" aria-label="Sakura Sushi — início">
            <BrandMark />
            <span className="truncate font-display text-xl font-medium tracking-normal">Sakura Sushi</span>
          </a>
          <nav className="hidden items-center gap-8 text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground md:flex" aria-label="Navegação principal">
            <a className="transition-colors hover:text-foreground" href="#especialidades">Menu</a>
            <a className="transition-colors hover:text-foreground" href="#sobre">Nossa história</a>
            <a className="transition-colors hover:text-foreground" href="#localizacao">Contato</a>
          </nav>
          <a href="#especialidades" className="grid h-10 w-10 place-items-center border border-border text-foreground md:hidden" aria-label="Ir para o menu">
            <Menu className="size-5" />
          </a>
        </header>

        <div className="relative z-10 mx-auto flex min-h-[calc(92svh-88px)] max-w-7xl items-end px-5 pb-14 sm:px-8 sm:pb-20 lg:px-12">
          <div className="max-w-3xl">
            <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand">
              <span className="h-px w-10 bg-brand" /> Alta gastronomia japonesa
            </p>
            <h1 className="font-display text-6xl font-medium leading-[0.94] tracking-normal text-foreground sm:text-7xl lg:text-8xl">
              Sakura Sushi
            </h1>
            <p className="mt-6 max-w-xl font-display text-2xl leading-snug text-foreground/90 sm:text-3xl">
              Tradição japonesa,<br /> sabor incomparável.
            </p>
            <div className="mt-9 flex items-center gap-6">
              <Button asChild size="lg" className="h-12 rounded-none bg-brand px-7 text-sm font-semibold text-brand-foreground shadow-none hover:bg-brand/90">
                <a href="#localizacao">Fazer reserva <ArrowUpRight /></a>
              </Button>
              <a href="#especialidades" className="hidden items-center gap-2 text-xs uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground sm:flex">
                Descobrir <ArrowDown className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="especialidades" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="mb-12 grid gap-5 border-b border-border pb-8 md:grid-cols-[1fr_1fr] md:items-end">
          <div>
            <p className="section-kicker">Seleção da casa</p>
            <h2 className="mt-3 font-display text-4xl font-medium tracking-normal sm:text-5xl">Nossas especialidades</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-muted-foreground md:justify-self-end">
            Cada peça revela a precisão do gesto, o frescor do ingrediente e o respeito pelo tempo.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {specialties.map((item, index) => (
            <article key={item.title} className="group">
              <div className="relative aspect-[4/5] overflow-hidden bg-card">
                <img src={item.image} alt={item.title} width={1200} height={1504} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]" />
                <span className="absolute left-4 top-4 grid h-8 w-8 place-items-center bg-background/85 text-xs text-brand">0{index + 1}</span>
              </div>
              <h3 className="mt-6 font-display text-2xl font-medium tracking-normal">{item.title}</h3>
              <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="sobre" className="border-y border-border bg-surface">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
          <div className="flex items-center px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
            <div className="max-w-xl">
              <p className="section-kicker">Desde 1987</p>
              <h2 className="mt-4 font-display text-4xl font-medium leading-tight tracking-normal sm:text-5xl">Uma história servida com respeito.</h2>
              <div className="mt-8 h-px w-16 bg-brand" />
              <p className="mt-8 text-base leading-8 text-muted-foreground">
                Nascido de uma tradição familiar, o Sakura preserva receitas e gestos transmitidos por gerações. Nossa cozinha une a disciplina japonesa à hospitalidade brasileira.
              </p>
              <p className="mt-5 text-base leading-8 text-muted-foreground">
                Peixes escolhidos diariamente, arroz preparado em pequenos lotes e ingredientes importados do Japão compõem uma experiência guiada pela essência de cada estação.
              </p>
              <div className="mt-10 flex gap-10 border-t border-border pt-7">
                <div><strong className="font-display text-3xl font-medium text-brand">39</strong><span className="mt-1 block text-xs uppercase tracking-[0.14em] text-muted-foreground">anos de história</span></div>
                <div><strong className="font-display text-3xl font-medium text-brand">12</strong><span className="mt-1 block text-xs uppercase tracking-[0.14em] text-muted-foreground">lugares no balcão</span></div>
              </div>
            </div>
          </div>
          <img src={interiorImage} alt="Interior sofisticado e balcão omakase do Sakura Sushi" width={1600} height={1200} loading="lazy" className="h-full min-h-[440px] w-full object-cover" />
        </div>
      </section>

      <section id="galeria" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="mb-12 flex items-end justify-between gap-6">
          <div><p className="section-kicker">Em detalhes</p><h2 className="mt-3 font-display text-4xl font-medium tracking-normal sm:text-5xl">A experiência Sakura</h2></div>
          <span className="hidden text-xs uppercase tracking-[0.16em] text-muted-foreground sm:block">季節 · Técnica & estação</span>
        </div>
        <div className="grid auto-rows-[230px] grid-cols-2 gap-3 md:auto-rows-[280px] md:grid-cols-4">
          {gallery.map((item, index) => (
            <figure key={item.alt} className={`group overflow-hidden bg-card ${item.className}`}>
              <img src={item.image} alt={item.alt} width={index === 4 ? 1600 : 1200} height={index === 4 ? 1200 : 1504} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03] group-hover:brightness-110" />
            </figure>
          ))}
        </div>
      </section>

      <section id="localizacao" className="border-t border-border bg-surface">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-[0.9fr_1.1fr]">
          <div className="px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
            <p className="section-kicker">Visite-nos</p>
            <h2 className="mt-4 font-display text-4xl font-medium tracking-normal sm:text-5xl">Sua mesa espera.</h2>
            <div className="mt-10 space-y-8">
              <div className="flex gap-4"><MapPin className="mt-1 size-5 shrink-0 text-brand" /><div><h3 className="text-sm font-semibold uppercase tracking-[0.14em]">Endereço</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">Alameda Santos, 1.415 — Jardins<br />São Paulo — SP, 01419-002</p></div></div>
              <div className="flex gap-4"><Clock3 className="mt-1 size-5 shrink-0 text-brand" /><div><h3 className="text-sm font-semibold uppercase tracking-[0.14em]">Horários</h3><p className="mt-2 text-sm leading-7 text-muted-foreground">Terça a quinta: 19h — 23h<br />Sexta e sábado: 19h — 00h<br />Domingo: 12h — 16h</p></div></div>
            </div>
            <Button asChild size="lg" className="mt-10 h-12 rounded-none bg-brand px-7 text-sm font-semibold text-brand-foreground hover:bg-brand/90">
              <a href={whatsappUrl} target="_blank" rel="noreferrer">Reservar pelo WhatsApp <MessageCircle /></a>
            </Button>
          </div>
          <a className="map-pattern group relative min-h-[440px] overflow-hidden border-t border-border lg:border-l lg:border-t-0" href="https://www.google.com/maps/search/?api=1&query=Alameda+Santos+1415+Sao+Paulo" target="_blank" rel="noreferrer" aria-label="Abrir localização no Google Maps">
            <div className="absolute inset-0 bg-map-overlay" />
            <div className="absolute left-[55%] top-[44%] -translate-x-1/2 -translate-y-1/2 text-center">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand text-brand-foreground shadow-brand"><MapPin className="size-7" /></span>
              <span className="mt-4 inline-flex items-center gap-2 bg-background/90 px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em]">Sakura Sushi <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
            </div>
          </a>
        </div>
      </section>

      <footer className="border-t border-border px-5 py-12 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1fr_auto_auto] md:items-end">
          <div><div className="flex items-center gap-3"><BrandMark /><span className="font-display text-xl">Sakura Sushi</span></div><p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">Tradição, técnica e hospitalidade em uma experiência japonesa singular.</p></div>
          <div className="text-sm text-muted-foreground"><a className="block hover:text-foreground" href="mailto:reservas@sakurasushi.com.br">reservas@sakurasushi.com.br</a><a className="mt-2 block hover:text-foreground" href={whatsappUrl} target="_blank" rel="noreferrer">Reservas via WhatsApp</a></div>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram do Sakura Sushi" className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"><Instagram className="size-4" /> Instagram</a>
        </div>
        <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:justify-between"><span>© 2026 Sakura Sushi. Todos os direitos reservados.</span><span>São Paulo · Brasil</span></div>
      </footer>

      <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Falar com o Sakura Sushi pelo WhatsApp" className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-whatsapp transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:bottom-7 sm:right-7">
        <MessageCircle className="size-6" fill="currentColor" />
      </a>
    </main>
  );
}