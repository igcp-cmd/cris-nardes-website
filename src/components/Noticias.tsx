import { motion } from "framer-motion";
import { Link } from "wouter";
import { ExternalLink, Play, Newspaper, ArrowRight } from "lucide-react";


import imgDesk from "@assets/photo1.webp";
import imgSerious from "@assets/photo2.webp";
import imgTeal from "@assets/photo3.webp";
import imgPink from "@assets/photo4.webp";
import imgHome from "@assets/photo5.webp";
import imgCampaign from "@assets/noticia-campanha.webp";
import imgLavaJato from "@assets/noticia-lava-jato.png";
import imgMoro from "@assets/noticia-moro.jpeg";

export type NewsItem = {
  title: string;
  source: string;
  domain: string;
  url: string;
  internalPath?: string;
  type: "article" | "video";
  videoId?: string;
  thumbnail?: string;
};

function resolveNewsHref(item: NewsItem) {
  if (!item.internalPath) return item.url;
  return `${import.meta.env.BASE_URL}${item.internalPath.replace(/^\//, "")}`;
}

// Photos of Cris — imported from src/assets via @assets alias
const THUMB = {
  desk:      imgDesk,      // mesa, camisa branca, sorrindo caloroso
  serious:   imgSerious,   // blazer preto, séria — segurança/anticorrupção
  teal:      imgTeal,      // blusa teal, certificados — governança
  pink:      imgPink,      // blazer rosa, livraria — institucional/TCU
  home:      imgHome,      // camisa branca, home office — versátil
  campaign:  imgCampaign,  // arte com Brasília + slogan
  lavajato:  imgLavaJato,  // arte "Lava Jato no DF Já!"
  moro:      imgMoro,      // foto Moro + Cris com cartaz "Lava Jato no DF Já!"
};

export const news: NewsItem[] = [
  {
    title: "Moro dá selo de aprovação à Lava Jato de Cris Nardes no DF",
    source: "Diário do Poder",
    domain: "diariodopoder.com.br",
    url: "https://diariodopoder.com.br/brasil-e-regioes/distrito-federal/e01-distrito-federal/moro-da-selo-de-aprovacao-a-lava-jato-de-cris-nardes-no-df",
    internalPath: "/noticias/moro-da-selo-de-aprovacao-a-lava-jato-de-cris-nardes-no-df",
    type: "article",
    thumbnail: THUMB.moro,
  },
  {
    title: "Desafios de Brasília na segurança pública",
    source: "Jornal de Brasília",
    domain: "jornaldebrasilia.com.br",
    url: "https://jornaldebrasilia.com.br/blogs-e-colunas/do-alto-da-torre/desafios-de-brasilia-na-seguranca-publica/",
    internalPath: "/noticias/desafios-de-brasilia-na-seguranca-publica",
    type: "article",
    thumbnail: THUMB.serious,
  },
  {
    title: "Governança e segurança pública no DF: especialistas debatem desafios e caminhos para uma gestão mais transparente",
    source: "BSB Digital",
    domain: "bsbdigital.com.br",
    url: "https://bsbdigital.com.br/noticia/65476/governanca-e-seguranca-publica-no-df-especialistas-debatem-desafios-e-caminhos-para-uma-gestao-mais-transparente",
    internalPath: "/noticias/governanca-e-seguranca-publica-no-df",
    type: "article",
    thumbnail: THUMB.teal,
  },
  {
    title: "Cris Nardes — Governança e Segurança Pública no DF",
    source: "YouTube",
    domain: "youtube.com",
    url: "https://youtu.be/CkxnLQPB0wM",
    type: "video",
    videoId: "CkxnLQPB0wM",
  },
  {
    title: "Cris Nardes — Candidata a Deputada Distrital pelo DF",
    source: "YouTube",
    domain: "youtube.com",
    url: "https://www.youtube.com/watch?v=VTKMG7q-pQw",
    type: "video",
    videoId: "VTKMG7q-pQw",
  },
  {
    title: "Cris Nardes propõe transparência, combate à corrupção e desenvolvimento econômico para o DF e região do Entorno",
    source: "Noticiarte",
    domain: "noticiarte.com.br",
    url: "https://noticiarte.com.br/cris-nardes-propoe-transparencia-combate-a-corrupcao-e-desenvolvimento-economico-para-o-distrito-federal-e-regiao-do-entorno/",
    internalPath: "/noticias/cris-nardes-propoe-transparencia-combate-a-corrupcao-e-desenvolvimento-economico",
    type: "article",
    thumbnail: THUMB.desk,
  },
  {
    title: "Programa Palavra Franca — Cris Nardes: Governança Pública e PRONAGOV",
    source: "YouTube",
    domain: "youtube.com",
    url: "https://youtu.be/IVjg285hZy8",
    type: "video",
    videoId: "IVjg285hZy8",
  },
  {
    title: "Cris Nardes celebra os 33 anos de São Sebastião e destaca o enorme potencial de crescimento da região",
    source: "EG News",
    domain: "egnews.com.br",
    url: "https://www.egnews.com.br/noticia/47390-cris-nardes-celebra-os-33-anos-de-sao-sebastiao-e-destaca-o-enorme-potencial-de",
    internalPath: "/noticias/cris-nardes-celebra-os-33-anos-de-sao-sebastiao",
    type: "article",
    thumbnail: THUMB.campaign,
  },
  {
    title: "Proposta de uma Lava Jato brasiliense",
    source: "Jornal de Brasília",
    domain: "jornaldebrasilia.com.br",
    url: "https://jornaldebrasilia.com.br/blogs-e-colunas/do-alto-da-torre/proposta-de-uma-lava-jato-brasiliense/",
    internalPath: "/noticias/proposta-de-uma-lava-jato-brasiliense",
    type: "article",
    thumbnail: THUMB.desk,
  },
  {
    title: "CNJ é alvo de crítica por discutir penduricalhos sem fiscalização externa",
    source: "Revista Oeste",
    domain: "revistaoeste.com",
    url: "https://revistaoeste.com/no-ponto/cnj-e-alvo-de-critica-por-discutir-penduricalhos-sem-fiscalizacao-externa/",
    internalPath: "/noticias/cnj-e-alvo-de-critica-por-discutir-penduricalhos-sem-fiscalizacao-externa",
    type: "article",
    thumbnail: THUMB.serious,
  },
  {
    title: "CNJ e supersalários: conflito de interesse no comitê de controle",
    source: "Cláudio Dantas",
    domain: "claudiodantas.com.br",
    url: "https://claudiodantas.com.br/entidade-conflito-comite-cnj-supersalarios/",
    internalPath: "/noticias/cnj-e-supersalarios-conflito-de-interesse",
    type: "article",
    thumbnail: THUMB.home,
  },
  {
    title: "Senado analisa projeto que aprimora e moderniza a gestão pública no Brasil",
    source: "Conectado ao Poder",
    domain: "conectadoaopoder.com.br",
    url: "https://conectadoaopoder.com.br/senado-analisa-projeto-que-aprimora-e-moderniza-a-gestao-publica-no-brasil/",
    internalPath: "/noticias/senado-analisa-projeto-que-aprimora-e-moderniza-a-gestao-publica",
    type: "article",
    thumbnail: THUMB.campaign,
  },
  {
    title: "Cris Nardes avalia projeto de governança no Senado como marco institucional",
    source: "Diário do Poder",
    domain: "diariodopoder.com.br",
    url: "https://diariodopoder.com.br/brasil-e-regioes/e01-brasil/cris-nardes-avalia-projeto-de-governanca-no-senado-como-marco-institucional",
    internalPath: "/noticias/cris-nardes-avalia-projeto-de-governanca-no-senado",
    type: "article",
    thumbnail: THUMB.teal,
  },
  {
    title: "Senado analisa criação de política de governança da administração pública federal",
    source: "O Antagonista",
    domain: "oantagonista.com.br",
    url: "https://oantagonista.com.br/brasil/senado-analisa-criacao-de-politica-de-governanca-da-administracao-publica-federal/",
    internalPath: "/noticias/senado-analisa-politica-de-governanca-publica",
    type: "article",
    thumbnail: THUMB.campaign,
  },
  {
    title: "Ex-secretária Cristiane Nardes diz que DF precisa de uma 'Lava Jato'",
    source: "Revista Oeste",
    domain: "revistaoeste.com",
    url: "https://revistaoeste.com/no-ponto/ex-secretaria-cristiane-nardes-diz-que-df-precisa-de-uma-lava-jato/",
    internalPath: "/noticias/cristiane-nardes-df-precisa-de-uma-lava-jato",
    type: "article",
    thumbnail: THUMB.lavajato,
  },
  {
    title: "Filha de ministro do TCU mira Câmara e quer 'Lava Jato' no DF",
    source: "SBT News",
    domain: "sbtnews.sbt.com.br",
    url: "https://sbtnews.sbt.com.br/colunas/coluna-do-iander/filha-de-ministro-do-tcu-mira-camara-e-quer-lava-jato-no-df",
    internalPath: "/noticias/filha-de-ministro-do-tcu-mira-camara",
    type: "article",
    thumbnail: THUMB.lavajato,
  },
  {
    title: "Cris Nardes promete atuar pela aprovação da lei da governança pública",
    source: "Diário do Poder",
    domain: "diariodopoder.com.br",
    url: "https://diariodopoder.com.br/brasil-e-regioes/cris-nardes-promete-atuar-pela-aprovacao-da-lei-da-governanca-publica",
    internalPath: "/noticias/cris-nardes-lei-da-governanca-publica",
    type: "article",
    thumbnail: THUMB.desk,
  },
  {
    title: "Augusto Nardes permanece no TCU e fortalece nome da filha Cris Nardes na disputa distrital",
    source: "Fato Parlamento",
    domain: "fatoparlamento.com.br",
    url: "https://fatoparlamento.com.br/augusto-nardes-permanece-no-tcu-e-fortalece-nome-da-filha-cris-nardes-na-disputa-distrital/",
    internalPath: "/noticias/augusto-nardes-fortalece-nome-de-cris-nardes",
    type: "article",
    thumbnail: THUMB.pink,
  },
  {
    title: "Filha de ministro do TCU se candidata a distrital",
    source: "Jornal de Brasília",
    domain: "jornaldebrasilia.com.br",
    url: "https://jornaldebrasilia.com.br/blogs-e-colunas/do-alto-da-torre/filha-de-ministro-do-tcu-se-candidata-a-distrital/",
    internalPath: "/noticias/filha-de-ministro-do-tcu-se-candidata-a-distrital",
    type: "article",
    thumbnail: THUMB.campaign,
  },
  {
    title: "Ministro do TCU desiste de disputar eleição e vai lançar a filha",
    source: "O Globo",
    domain: "oglobo.globo.com",
    url: "https://oglobo.globo.com/blogs/lauro-jardim/post/2026/05/ministro-do-tcu-desiste-de-disputar-eleicao-e-vai-lancar-a-filha.ghtml",
    internalPath: "/noticias/ministro-do-tcu-lanca-a-filha",
    type: "article",
    thumbnail: THUMB.pink,
  },
  {
    title: "Damares Alves e Cristiane Nardes defendem Lava Jato do DF",
    source: "Diário do Poder",
    domain: "diariodopoder.com.br",
    url: "https://diariodopoder.com.br/brasil-e-regioes/damares-alves-e-cristiane-nardes-defendem-lava-jato-do-df",
    internalPath: "/noticias/damares-alves-e-cristiane-nardes-defendem-lava-jato",
    type: "article",
    thumbnail: THUMB.lavajato,
  },
];

/** Large featured article — image fills card, title overlaid at bottom */
export function FeaturedArticleCard({ item }: { item: NewsItem }) {
  return (
    <motion.a
      href={resolveNewsHref(item)}
      target={item.internalPath ? undefined : "_blank"}
      rel={item.internalPath ? undefined : "noreferrer noopener"}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55 }}
      className="group relative flex flex-col overflow-hidden bg-slate-900 cursor-pointer aspect-[4/3] w-full"
    >
      {item.thumbnail ? (
        <img
          src={item.thumbnail}
          alt={item.title}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-70"
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-[#0040b0]" />
      )}

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

      {/* Source badge top-left */}
      <div className="absolute top-4 left-4 z-10 bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 flex items-center gap-1.5">
        <img
          src={`https://www.google.com/s2/favicons?domain=${item.domain}&sz=16`}
          alt=""
          className="w-3 h-3"
          onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
        />
        {item.source}
      </div>

      {/* Text bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-10 p-4 sm:p-6">
        <p className="font-serif text-white text-lg sm:text-2xl lg:text-3xl font-bold leading-tight mb-2 sm:mb-3 group-hover:text-accent transition-colors line-clamp-3">
          {item.title}
        </p>
        <div className="flex items-center gap-1.5 text-white/70 font-sans text-[10px] sm:text-xs font-bold uppercase tracking-widest">
          <span className="text-accent">Leia mais</span>
          <ExternalLink className="w-3 h-3 text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </div>
      </div>
    </motion.a>
  );
}

/** Compact horizontal article — small thumb left, text right */
export function CompactArticleCard({ item, index }: { item: NewsItem; index: number }) {
  return (
    <motion.a
      href={resolveNewsHref(item)}
      target={item.internalPath ? undefined : "_blank"}
      rel={item.internalPath ? undefined : "noreferrer noopener"}
      initial={{ opacity: 0, x: 16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="group flex gap-3 sm:gap-4 py-3 sm:py-4 cursor-pointer"
    >
      {/* Thumbnail */}
      <div className="relative shrink-0 w-16 h-16 sm:w-24 sm:h-24 overflow-hidden bg-slate-100">
        {item.thumbnail ? (
          <img
            src={item.thumbnail}
            alt={item.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary to-[#0040b0] flex items-center justify-center">
            <Newspaper className="w-5 h-5 sm:w-6 h-6 text-white/30" />
          </div>
        )}
      </div>

      {/* Text */}
      <div className="flex flex-col justify-center gap-0.5 sm:gap-1 min-w-0">
        <span className="font-sans text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-primary">
          {item.source}
        </span>
        <p className="font-sans text-xs sm:text-[15px] font-semibold text-slate-800 leading-snug group-hover:text-primary transition-colors line-clamp-3">
          {item.title}
        </p>
        <div className="flex items-center gap-1 text-slate-400 font-sans text-[10px] sm:text-[11px] mt-0.5">
          <ExternalLink className="w-2.5 h-2.5 sm:w-3 h-3 shrink-0" />
          <span className="truncate">{item.domain}</span>
        </div>
      </div>
    </motion.a>
  );
}

/** Legacy grid card — kept for the "show more" rows */
export function ArticleCard({ item, index }: { item: NewsItem; index: number }) {
  return (
    <motion.a
      href={resolveNewsHref(item)}
      target={item.internalPath ? undefined : "_blank"}
      rel={item.internalPath ? undefined : "noreferrer noopener"}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
      className="group flex gap-4 py-4 border-b border-slate-200 last:border-0 cursor-pointer"
    >
      <div className="relative shrink-0 w-20 h-20 overflow-hidden bg-slate-100">
        {item.thumbnail ? (
          <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" decoding="async" />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary to-[#0040b0] flex items-center justify-center">
            <Newspaper className="w-5 h-5 text-white/30" />
          </div>
        )}
      </div>
      <div className="flex flex-col justify-center gap-1 min-w-0">
        <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-primary">{item.source}</span>
        <p className="font-sans text-sm font-semibold text-slate-800 leading-snug group-hover:text-primary transition-colors line-clamp-2">{item.title}</p>
        <div className="flex items-center gap-1 text-slate-400 font-sans text-[11px]">
          <ExternalLink className="w-3 h-3 shrink-0" />
          <span>{item.domain}</span>
        </div>
      </div>
    </motion.a>
  );
}

export function VideoCard({ item, index }: { item: NewsItem; index: number }) {
  return (
    <motion.a
      href={item.url}
      target="_blank"
      rel="noreferrer noopener"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
      className="group flex flex-col bg-white border border-slate-200 rounded-none shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden cursor-pointer"
    >
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden bg-slate-900">
        <img
          src={`https://img.youtube.com/vi/${item.videoId}/mqdefault.jpg`}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {/* Play overlay */}
        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
          <div className="w-14 h-14 rounded-full bg-red-600 flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
            <Play className="w-6 h-6 text-white fill-white ml-1" />
          </div>
        </div>
        {/* YouTube badge */}
        <div className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1 flex items-center gap-1">
          <Play className="w-2.5 h-2.5 fill-white" />
          YouTube
        </div>
      </div>

      {/* Title */}
      <div className="px-4 py-3 flex flex-col gap-2">
        <p className="font-sans text-sm sm:text-base font-semibold text-slate-800 leading-snug group-hover:text-primary transition-colors line-clamp-2">
          {item.title}
        </p>
        <div className="flex items-center gap-1.5 text-red-600 font-sans text-xs font-bold uppercase tracking-widest">
          <span>Assistir</span>
          <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </div>
      </div>
    </motion.a>
  );
}

export default function Noticias() {
  return (
    <section
      id="noticias"
      className="pt-6 sm:pt-8 pb-16 sm:pb-20 lg:pb-28 bg-white relative overflow-hidden"
    >

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Videos */}
        <div className="mb-10 sm:mb-14">
          <div className="flex items-center gap-3 mb-6">
            <Play className="w-4 h-4 text-primary fill-primary" />
            <span className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-primary">Vídeos</span>
            <div className="flex-1 h-px bg-slate-300" />
          </div>

          {/* Mobile: horizontal snap carousel */}
          <div className="sm:hidden flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-4 px-4 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {news
              .filter((item) => item.type === "video")
              .map((item, i) => (
                <div key={item.url} className="snap-start shrink-0 w-[78vw]">
                  <VideoCard item={item} index={i} />
                </div>
              ))}
          </div>

          {/* sm+: grid */}
          <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {news
              .filter((item) => item.type === "video")
              .map((item, i) => (
                <VideoCard key={item.url} item={item} index={i} />
              ))}
          </div>
        </div>

        {/* Articles */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <Newspaper className="w-4 h-4 text-primary" />
            <span className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-primary">Notícias</span>
            <div className="flex-1 h-px bg-slate-300" />
          </div>

          {(() => {
            const articles = news.filter((item) => item.type === "article");
            const featured = articles[0];
            const secondLeft = articles[1];
            const rightCol = articles.slice(2, 6);
            return (
              <>
                {/* Mobile: horizontal snap carousel using FeaturedArticleCard */}
                <div className="sm:hidden flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-4 px-4 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {articles.slice(0, 6).map((item, i) => (
                    <div key={item.url} className="snap-start shrink-0 w-[78vw]">
                      <FeaturedArticleCard item={item} />
                    </div>
                  ))}
                </div>

                {/* sm+: newspaper layout */}
                <div className="hidden sm:block">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-slate-200 bg-white mb-6">
                    {/* Left column */}
                    <div className="flex flex-col border-b lg:border-b-0 lg:border-r border-slate-200">
                      {featured && <FeaturedArticleCard item={featured} />}
                      {secondLeft && (
                        <div className="px-5 border-t border-slate-200">
                          <CompactArticleCard item={secondLeft} index={0} />
                        </div>
                      )}
                    </div>
                    {/* Right column — compact list */}
                    <div className="px-5 divide-y divide-slate-200">
                      {rightCol.map((item, i) => (
                        <CompactArticleCard key={item.url} item={item} index={i} />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Ver mais */}
                <div className="mt-6 sm:mt-8 flex justify-center">
                  <Link href="/noticias" className="inline-flex items-center gap-2 bg-primary text-white font-sans font-bold uppercase tracking-widest text-sm px-8 py-4 hover:bg-primary/90 transition-colors group">
                    Ver todas as notícias
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </>
            );
          })()}
        </div>
      </div>
    </section>
  );
}
