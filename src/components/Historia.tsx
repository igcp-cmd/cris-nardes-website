import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

import photo1 from "@assets/photo1.webp";
import photo2 from "@assets/photo2.webp";
import photo3 from "@assets/photo3.webp";
import photo4 from "@assets/photo4.webp";
import photo5 from "@assets/photo5.webp";

const milestones = [
  {
    id: 1,
    title: "Raízes e Valores",
    description:
      "Filha do ministro Augusto Nardes, do Tribunal de Contas da União — relator das 'pedaladas fiscais' que culminaram no impeachment de Dilma Rousseff. Cresceu com os valores de transparência, coragem e compromisso com a verdade.",
    photo: photo1,
  },
  {
    id: 2,
    title: "Jornalismo e Combate à Corrupção",
    description:
      "Como jornalista, investigou e narrou os bastidores do poder. Seu olhar crítico sobre a gestão pública tornou-se a base de uma carreira dedicada à transformação do Estado brasileiro.",
    photo: photo2,
  },
  {
    id: 3,
    title: "Secretária de Governança do DF",
    description:
      "Nomeada Secretária de Estado de Governança do Distrito Federal, levou rigor técnico e transparência à gestão pública. Foi exonerada após exigir transparência e denunciar corrupção — um preço que pagou com orgulho.",
    photo: photo3,
  },
  {
    id: 4,
    title: "Rede Governança Brasil",
    description:
      "Fundadora e presidente da Rede Governança Brasil. Idealizou o Pronagov, metodologia aplicada em mais de 400 municípios brasileiros. Autora de mais de 20 obras sobre eficiência e gestão pública.",
    photo: photo4,
  },
  {
    id: 5,
    title: "Mãe, Mulher e Candidata",
    description:
      "Mãe atípica do Enrico — criança com altas habilidades — e tia de sobrinhos autistas, conhece na pele a luta das famílias que dependem de um Estado eficiente. Hoje, dá o próximo passo: candidata a Deputada Distrital pelo Distrito Federal.",
    photo: photo5,
  },
];

const VISIBLE = 2;
const MAX_DESKTOP = milestones.length - VISIBLE;

export default function Historia() {
  const [current, setCurrent] = useState(0);
  const [mCurrent, setMCurrent] = useState(0);

  const prev = () => setCurrent((c) => Math.max(0, c - 1));
  const next = () => setCurrent((c) => Math.min(MAX_DESKTOP, c + 1));
  const mPrev = () => setMCurrent((c) => Math.max(0, c - 1));
  const mNext = () => setMCurrent((c) => Math.min(milestones.length - 1, c + 1));

  const ITEM_PCT = 100 / milestones.length;
  const trackX = current * ITEM_PCT;
  const mTrackX = mCurrent * ITEM_PCT;

  return (
    <section
      id="historia"
      className="bg-primary py-6 sm:py-8 lg:py-10 relative overflow-hidden"
    >
      {/* Dot-grid texture */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center mb-4 sm:mb-5 lg:mb-6"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-white uppercase leading-none tracking-tight">
            Minha{" "}
            <span className="text-accent relative inline-block">
              História
              <span className="absolute -top-1 sm:-top-2 -right-4 sm:-right-5 text-accent text-xl sm:text-2xl font-sans select-none animate-pulse">
                ✦
              </span>
            </span>
          </h2>
          <div className="w-16 sm:w-20 h-1 bg-accent mx-auto mt-2 sm:mt-3" />
        </motion.div>

        {/* ─── DESKTOP CAROUSEL (md+) ─────────────────────────────────── */}
        <div className="hidden md:block">
          <div className="overflow-hidden" style={{ minHeight: "clamp(240px, 28vw, 360px)" }}>
            <div
              className="flex h-full"
              style={{
                width: `${milestones.length * (100 / VISIBLE)}%`,
                transform: `translateX(-${trackX}%)`,
                transition: "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {milestones.map((m, i) => (
                <div
                  key={m.id}
                  className="relative"
                  style={{
                    width: `${ITEM_PCT}%`,
                    flexShrink: 0,
                    minHeight: "clamp(240px, 28vw, 360px)",
                  }}
                >
                  {/* Timeline line segment across each column */}
                  <div className="absolute top-1/2 left-0 right-0 h-[3px] bg-white/20 -translate-y-1/2 z-0" />
                  <div className="absolute top-1/2 left-0 right-0 h-[3px] bg-accent/60 -translate-y-1/2 z-0 shadow-[0_0_12px_rgba(252,255,0,0.35)]" />

                  <HorizontalCard milestone={m} index={i} />
                </div>
              ))}
            </div>
          </div>

          {/* Arrow controls */}
          <div className="flex items-center justify-center gap-6 mt-3">
            <button
              onClick={prev}
              disabled={current === 0}
              aria-label="Anterior"
              className="w-12 h-12 border-2 border-white/40 flex items-center justify-center text-white hover:border-accent hover:text-accent disabled:opacity-25 disabled:cursor-not-allowed transition-all duration-200 group"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
            </button>

            {/* Step dots */}
            <div className="flex items-center gap-2">
              {Array.from({ length: MAX_DESKTOP + 1 }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  aria-label={`Ir para ${i + 1}`}
                  className={`rounded-full transition-all duration-300 ${
                    i === current
                      ? "w-6 h-2.5 bg-accent"
                      : "w-2.5 h-2.5 bg-white/30 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              disabled={current === MAX_DESKTOP}
              aria-label="Próximo"
              className="w-12 h-12 border-2 border-white/40 flex items-center justify-center text-white hover:border-accent hover:text-accent disabled:opacity-25 disabled:cursor-not-allowed transition-all duration-200 group"
            >
              <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* ─── MOBILE CAROUSEL (<md) ──────────────────────────────────── */}
        <div className="md:hidden">
          <div className="overflow-hidden">
            <div
              className="flex"
              style={{
                width: `${milestones.length * 100}%`,
                transform: `translateX(-${mTrackX}%)`,
                transition: "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {milestones.map((m, i) => (
                <div
                  key={m.id}
                  style={{ width: `${ITEM_PCT}%`, flexShrink: 0 }}
                >
                  <MobileCard milestone={m} index={i} total={milestones.length} />
                </div>
              ))}
            </div>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center justify-center gap-6 mt-4">
            <button
              onClick={mPrev}
              disabled={mCurrent === 0}
              aria-label="Anterior"
              className="w-11 h-11 border-2 border-white/40 flex items-center justify-center text-white hover:border-accent hover:text-accent disabled:opacity-25 disabled:cursor-not-allowed transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <span className="text-white/60 font-sans text-sm tabular-nums min-w-[48px] text-center">
              {mCurrent + 1} / {milestones.length}
            </span>
            <button
              onClick={mNext}
              disabled={mCurrent === milestones.length - 1}
              aria-label="Próximo"
              className="w-11 h-11 border-2 border-white/40 flex items-center justify-center text-white hover:border-accent hover:text-accent disabled:opacity-25 disabled:cursor-not-allowed transition-all"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Desktop Horizontal Card ───────────────────────────────────── */
function HorizontalCard({
  milestone,
  index,
}: {
  milestone: (typeof milestones)[0];
  index: number;
}) {
  const isTop = index % 2 === 0;

  return (
    <div
      className="grid grid-rows-[1fr_auto_1fr] h-full"
    >
      {/* Top half */}
      <div className="flex flex-col justify-end items-center pb-0">
        {isTop && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
            className="flex flex-col items-center w-full px-3 lg:px-4"
          >
            {/* Photo */}
            <div className="w-[65px] h-[65px] lg:w-[80px] lg:h-[80px] xl:w-[90px] xl:h-[90px] mb-1 rounded-full border-[3px] border-accent overflow-hidden shadow-[0_6px_20px_rgba(0,0,0,0.45)] group cursor-default transition-transform duration-500 hover:scale-105 hover:shadow-[0_8px_28px_rgba(252,255,0,0.35)] shrink-0">
              <img
                src={milestone.photo}
                alt={milestone.title}
                className="w-full h-full object-cover object-top grayscale-0 transition-all duration-700"
                loading="lazy"
                decoding="async"
              />
            </div>

            {/* Card */}
            <div className="bg-white/8 backdrop-blur-md border border-white/15 rounded-xl p-2 lg:p-2.5 xl:p-3 text-left relative w-[90%] lg:w-[86%] xl:w-[84%] shadow-lg overflow-hidden">
              <div className="absolute top-1 right-2 text-white opacity-10 font-serif text-4xl leading-none z-0 pointer-events-none select-none">
                0{index + 1}
              </div>
              <h3 className="font-serif text-accent uppercase text-xs lg:text-sm xl:text-base leading-tight mb-1 z-10 relative">
                {milestone.title}
              </h3>
              <p className="font-sans text-[11px] lg:text-xs xl:text-[13px] text-white/85 font-medium leading-snug z-10 relative">
                {milestone.description}
              </p>
            </div>

            {/* Connector */}
            <div className="w-[2px] h-3 lg:h-4 bg-accent mt-1 shadow-[0_0_8px_rgba(252,255,0,0.4)]" />
          </motion.div>
        )}
      </div>

      {/* Dot */}
      <div className="flex items-center justify-center py-1 z-10 relative">
        <div className="w-4 h-4 lg:w-5 lg:h-5 rounded-full bg-accent border-[3px] border-primary z-20 shadow-[0_0_12px_rgba(252,255,0,0.7)] relative">
          <div className="absolute inset-0 bg-accent rounded-full animate-ping opacity-30" />
        </div>
      </div>

      {/* Bottom half */}
      <div className="flex flex-col justify-start items-center pt-0">
        {!isTop && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
            className="flex flex-col items-center w-full px-3 lg:px-4"
          >
            {/* Connector */}
            <div className="w-[2px] h-3 lg:h-4 bg-accent mb-1 shadow-[0_0_8px_rgba(252,255,0,0.4)]" />

            {/* Card */}
            <div className="bg-white/8 backdrop-blur-md border border-white/15 rounded-xl p-2 lg:p-2.5 xl:p-3 text-left relative w-[90%] lg:w-[86%] xl:w-[84%] shadow-lg overflow-hidden mb-1">
              <div className="absolute top-1 right-2 text-white opacity-10 font-serif text-4xl leading-none z-0 pointer-events-none select-none">
                0{index + 1}
              </div>
              <h3 className="font-serif text-accent uppercase text-xs lg:text-sm xl:text-base leading-tight mb-1 z-10 relative">
                {milestone.title}
              </h3>
              <p className="font-sans text-[11px] lg:text-xs xl:text-[13px] text-white/85 font-medium leading-snug z-10 relative">
                {milestone.description}
              </p>
            </div>

            {/* Photo */}
            <div className="w-[65px] h-[65px] lg:w-[80px] lg:h-[80px] xl:w-[90px] xl:h-[90px] rounded-full border-[3px] border-accent overflow-hidden shadow-[0_6px_20px_rgba(0,0,0,0.45)] group cursor-default transition-transform duration-500 hover:scale-105 hover:shadow-[0_8px_28px_rgba(252,255,0,0.35)] shrink-0">
              <img
                src={milestone.photo}
                alt={milestone.title}
                className="w-full h-full object-cover object-top grayscale-0 transition-all duration-700"
                loading="lazy"
                decoding="async"
              />
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

/* ─── Mobile Card ───────────────────────────────────────────────── */
function MobileCard({
  milestone,
  index,
  total,
}: {
  milestone: (typeof milestones)[0];
  index: number;
  total: number;
}) {
  return (
    <div className="flex flex-col items-center px-4 sm:px-6 py-2">
      {/* Step indicator */}
      <div className="flex items-center gap-2 mb-3 self-start w-full">
        <span className="font-serif text-accent text-2xl leading-none opacity-40">
          0{index + 1}
        </span>
        <div className="h-px flex-1 bg-accent/30" />
        <span className="font-sans text-white/40 text-xs font-bold uppercase tracking-widest">{index + 1}/{total}</span>
      </div>

      {/* Photo */}
      <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-[3px] border-accent overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.5)] mb-3 shrink-0">
        <img
          src={milestone.photo}
          alt={milestone.title}
          className="w-full h-full object-cover object-top"
          loading="lazy"
          decoding="async"
        />
      </div>

      {/* Text */}
      <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-xl p-4 sm:p-5 w-[92%] sm:w-[88%] text-center">
        <h3 className="font-serif text-accent uppercase text-base sm:text-lg leading-tight mb-2">
          {milestone.title}
        </h3>
        <p className="font-sans text-sm text-white/90 leading-relaxed">
          {milestone.description}
        </p>
      </div>
    </div>
  );
}
