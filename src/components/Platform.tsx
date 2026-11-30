import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Bus, Car, HeartPulse, Cog, ChevronLeft, ChevronRight } from "lucide-react";

const bandeiras = [
  {
    icon: <ShieldCheck className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />,
    title: "Combate à Corrupção",
    description: "Fiscalização rigorosa da gestão pública. Transparência total e implacável contra desvios de recursos."
  },
  {
    icon: <Bus className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />,
    title: "Transporte Gratuito",
    description: "Luta pela gratuidade no transporte público coletivo do DF, garantindo o direito de ir e vir."
  },
  {
    icon: <Car className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />,
    title: "CNH Social Real",
    description: "Isenção total de taxas para a primeira CNH para quem ganha até 2 salários mínimos."
  },
  {
    icon: <HeartPulse className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />,
    title: "Famílias Atípicas",
    description: "Redes permanentes de acolhimento em saúde mental e proteção integral contra a violência infantil."
  },
  {
    icon: <Cog className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />,
    title: "Estado Eficiente",
    description: "Governança técnica. 'A fila do hospital não é falta de dinheiro, é falta de gestão.'"
  }
];

export default function Platform() {
  const [current, setCurrent] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const goTo = (idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>("[data-card]");
    if (!card) return;
    // gap-4 = 16px
    const step = card.offsetWidth + 16;
    track.style.transform = `translateX(-${step * idx}px)`;
    track.style.transition = "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)";
    setCurrent(idx);
  };

  const prev = () => goTo(Math.max(0, current - 1));
  const next = () => goTo(Math.min(bandeiras.length - 1, current + 1));

  return (
    <section id="bandeiras" className="py-14 sm:py-20 lg:py-24 bg-primary text-white relative overflow-hidden">
      {/* Background diagonal */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-[8vw] bg-muted" style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 0)" }} />
      </div>
      <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMiIgZmlsbD0iI2ZmZmZmZiIvPjwvc3ZnPg==')] z-0 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-8 sm:pt-12">

        {/* Header */}
          <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 lg:gap-16 items-start lg:items-end mb-10 sm:mb-14">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="w-full lg:w-1/2"
            >
              <div className="inline-block bg-accent text-primary px-3 sm:px-4 py-1.5 font-sans font-extrabold uppercase tracking-widest text-xs sm:text-sm mb-4 sm:mb-6 transform -skew-x-6">
                O Nosso Propósito
              </div>
              <h2 className="text-4xl sm:text-5xl lg:text-7xl xl:text-8xl font-serif uppercase leading-[0.9] text-white">
                Bandeiras <br className="hidden sm:block" />de <span className="text-accent">Luta</span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full lg:w-1/2"
            >
              <p className="text-base sm:text-lg lg:text-xl xl:text-2xl font-sans font-medium text-blue-100 border-l-4 border-accent pl-5 py-2 leading-snug">
                Nossa missão é transformar o DF com coragem, técnica e compromisso inegociável com a verdade.
              </p>
            </motion.div>
          </div>

        {/* Carousel */}
        <div className="relative">
          {/* Overflow clip wrapper — no scroll possible */}
          <div className="overflow-hidden">
            {/* Track — moves via transform only */}
            <div
              ref={trackRef}
              className="flex gap-4"
              style={{ willChange: "transform" }}
            >
              {bandeiras.map((item, i) => (
                <div
                  key={i}
                  data-card
                  className="flex-[0_0_88%] sm:flex-[0_0_calc(50%-8px)] lg:flex-[0_0_calc(33.333%-11px)] snap-start"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: i * 0.07 }}
                    className="bg-white text-primary p-6 sm:p-8 rounded-none h-full flex flex-col
                      shadow-[4px_4px_0px_0px_rgba(26,147,111,1)]
                      hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_rgba(252,255,0,1)]
                      transition-all group"
                  >
                    <div className="bg-slate-100 w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center mb-5 sm:mb-6 group-hover:scale-110 group-hover:bg-accent transition-all duration-300">
                      {item.icon}
                    </div>
                    <h3 className="text-lg sm:text-xl font-serif uppercase font-medium mb-3 leading-tight">{item.title}</h3>
                    <div className="w-10 h-1 bg-secondary mb-4 group-hover:bg-primary transition-colors" />
                    <p className="text-sm sm:text-base text-slate-600 font-sans font-medium leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 mt-6">
            {/* Dots */}
            <div className="flex gap-2">
              {bandeiras.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`transition-all duration-300 rounded-none ${
                    i === current
                      ? "w-8 h-2 bg-accent"
                      : "w-2 h-2 bg-white/30 hover:bg-white/60"
                  }`}
                  aria-label={`Bandeira ${i + 1}`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex gap-2">
              <button
                onClick={prev}
                disabled={current === 0}
                className="w-9 h-9 sm:w-10 sm:h-10 border-2 border-white/40 flex items-center justify-center text-white hover:bg-white hover:text-primary transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                aria-label="Anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={next}
                disabled={current === bandeiras.length - 1}
                className="w-9 h-9 sm:w-10 sm:h-10 border-2 border-white/40 flex items-center justify-center text-white hover:bg-white hover:text-primary transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                aria-label="Próximo"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
