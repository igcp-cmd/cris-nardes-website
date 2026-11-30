import { motion } from "framer-motion";
import fundoBg from "@assets/coragem-fundo.png";
import fotoCutout from "@assets/coragem-foto-recorte.webp";
const logoBanner = `${import.meta.env.BASE_URL}hero/logo-principal.webp`;

/**
 * Responsiveness strategy:
 *
 * DESKTOP (md = 768px+):
 *   Aspect-ratio container locks the section to 3543:1181 ≈ 3:1.
 *   All children are absolutely-positioned with %-based coords so they
 *   scale perfectly from 768 px up to 4 K.
 *   Font sizes use max(floor, Xvw) → readable at tablet widths, still
 *   scales proportionally on large screens (no upper cap = user preference).
 *
 * MOBILE (<md):
 *   Stack layout: photo crop → white text block → blue stats block.
 *   Photo uses aspect-[4/3] + object-cover object-top to show the face.
 *
 * Blue area starts at y ≈ 55 % of section height.
 * Absolute-child %: top/bottom/left/right → % of parent HEIGHT.
 *                   padding             → % of parent WIDTH (CSS quirk).
 */
export default function Coragem() {
  return (
    <section id="coragem" className="overflow-hidden">

      {/* ── DESKTOP / TABLET (md+) ──────────────────────────────── */}
      <div
        className="hidden md:block relative w-full"
        style={{ aspectRatio: "3543/1380" }}
      >
        {/* 1 — Background */}
        <img
          src={fundoBg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
        />

        {/* 2 — Logo: vertically centred in blue area (55–100%), inside left column */}
        <div
          className="absolute pointer-events-none select-none"
          style={{ top: "68%", left: "5%", width: "22%" }}
        >
          <img
            src={logoBanner}
            alt=""
            aria-hidden="true"
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </div>

        {/* 3 — Photo cutout: full-canvas overlay.
             New image is 4:3; container is ~3:1. Using height:100% + width:auto
             keeps the people at the correct scale (≈52% of container width),
             centered between the left/right text columns. */}
        <img
          src={fotoCutout}
          alt="Cris Nardes"
          className="absolute top-0 bottom-0 select-none pointer-events-none"
          style={{ height: "100%", width: "auto", left: "50%", transform: "translateX(-50%)" }}
        />

        {/* 4 — LEFT: "Minha Luta" heading — white area */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="absolute"
          style={{
            top: "13%",
            left: 0,
            width: "27%",
            paddingLeft: "4.5%",
            paddingRight: "0.8%",
          }}
        >
          <p
            className="font-serif uppercase leading-none text-gray-800"
            style={{ fontSize: "max(52px, 7.2vw)", lineHeight: 0.95 }}
          >
            <span className="block">Minha</span>
            <span className="block text-primary relative" style={{ whiteSpace: "nowrap" }}>
              Luta
              <span
                className="absolute text-accent font-sans select-none"
                style={{ top: "-0.2em", right: "-0.45em", fontSize: "0.38em", lineHeight: 1 }}
              >
                ✦
              </span>
            </span>
          </p>
          <div style={{ width: "max(56px, 5.5vw)", height: "6px", background: "#fcff00", marginTop: "0.45em" }} />
        </motion.div>

        {/* 5 — RIGHT: "A coragem" block — white area, top of right column */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="absolute overflow-hidden"
          style={{
            top: "3%",
            right: 0,
            bottom: "63%",
            width: "27%",
            paddingRight: "2.2%",
            paddingLeft: "0.8%",
            textAlign: "left",
          }}
        >
          <p
            className="font-black uppercase tracking-widest text-gray-600 font-sans"
            style={{ fontSize: "max(10px, 0.95vw)", marginBottom: "0.4em", lineHeight: 1.2 }}
          >
            A coragem de enfrentar o sistema
          </p>
          <p
            className="text-gray-800 font-sans"
            style={{ fontSize: "max(11px, 1.05vw)", lineHeight: 1.35 }}
          >
            <span className="bg-accent text-foreground font-semibold">
              Filha do ministro do TCU Augusto Nardes (relator das "pedaladas
              fiscais" que pôs fim ao Governo corrupto de Dilma Rousseff),
            </span>{" "}
            Cris Nardes herdou a firmeza para não se curvar. Como Secretária de
            Governança do DF, defendeu mais transparência na gestão pública e
            não abriu mão de seus princípios, mesmo diante de custos políticos.
          </p>
        </motion.div>

        {/* 5 — RIGHT: "Sensibilidade" block — white area, below "A coragem" */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="absolute overflow-hidden"
          style={{
            top: "39%",
            right: 0,
            bottom: "47%",
            width: "27%",
            paddingRight: "2.2%",
            paddingLeft: "0.8%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-start",
            textAlign: "left",
          }}
        >
          <p
            className="font-black font-sans"
            style={{ fontSize: "max(10px, 0.95vw)", marginBottom: "0.4em", lineHeight: 1.2 }}
          >
            <span className="bg-accent text-gray-900" style={{ paddingLeft: 2, paddingRight: 2 }}>
              Sensibilidade Real e Resultados Concretos
            </span>
          </p>
          <p
            className="text-gray-700 font-sans"
            style={{ fontSize: "max(10px, 0.95vw)", lineHeight: 1.35 }}
          >
            Como mãe atípica do Enrico (altas habilidades) e tia de sobrinhos
            autistas, Cris sente na pele a urgência de um Estado eficiente.
            Essa vivência virou ação nacional:
          </p>
        </motion.div>

        {/* 6 — RIGHT stats: blue area */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="absolute"
          style={{
            top: "68%",
            right: 0,
            width: "27%",
            paddingRight: "2.2%",
            paddingLeft: "0.8%",
            display: "flex",
            flexDirection: "column",
            gap: "0.9em",
            textAlign: "left",
          }}
        >
          <div>
            <p
              className="font-black text-white font-sans"
              style={{ fontSize: "max(14px, 1.5vw)", lineHeight: 1.15 }}
            >
              +400 municípios integrados
            </p>
            <p
              className="text-white/90 font-sans"
              style={{ fontSize: "max(11px, 1.0vw)", lineHeight: 1.3 }}
            >
              com sua metodologia de gestão.
            </p>
          </div>
          <div>
            <p
              className="font-black text-white font-sans"
              style={{ fontSize: "max(14px, 1.5vw)", lineHeight: 1.15 }}
            >
              +20 obras publicadas sobre
            </p>
            <p
              className="text-white/90 font-sans"
              style={{ fontSize: "max(11px, 1.0vw)", lineHeight: 1.3 }}
            >
              eficiência pública e integridade.
            </p>
          </div>
        </motion.div>
      </div>

      {/* ── MOBILE (<md) ─────────────────────────────────────────── */}
      <div className="md:hidden">

        {/* Photo: aspect-[4/3] crop showing upper body / face */}
        <div className="relative w-full bg-white overflow-hidden" style={{ aspectRatio: "4/3" }}>
          <img
            src={fundoBg}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
          />
          <img
            src={fotoCutout}
            alt="Cris Nardes"
            className="absolute inset-0 w-full h-full object-cover object-top select-none pointer-events-none"
          />
        </div>

        {/* White text block */}
        <div className="bg-white px-5 sm:px-10 pt-8 pb-8">
          <h2 className="font-serif uppercase text-gray-800 leading-none mb-2" style={{ fontSize: "max(48px, 12vw)" }}>
            Minha{" "}
            <span className="text-primary relative inline-block">
              Luta
              <span className="absolute text-accent font-sans select-none" style={{ top: "-0.2em", right: "-0.45em", fontSize: "0.4em" }}>✦</span>
            </span>
          </h2>
          <div className="h-1.5 bg-accent mb-6" style={{ width: "80px" }} />
          <p className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-gray-500 mb-3 font-sans">
            A coragem de enfrentar o sistema
          </p>
          <p className="text-sm sm:text-base text-gray-800 leading-relaxed font-sans">
            <span className="bg-accent text-foreground font-semibold">
              Filha do ministro do TCU Augusto Nardes (relator das "pedaladas
              fiscais" que pôs fim ao Governo corrupto de Dilma Rousseff),
            </span>{" "}
            Cris Nardes herdou a firmeza para não se curvar. Como Secretária de
            Governança do DF, defendeu mais transparência na gestão pública e
            não abriu mão de seus princípios, mesmo diante de custos políticos.
          </p>
        </div>

        {/* Blue stats block */}
        <div className="bg-primary px-5 sm:px-10 py-8">
          <div className="mb-6 overflow-hidden" style={{ height: "60px" }}>
            <img src={logoBanner} alt="@CrisNardesDF" className="h-full w-auto" />
          </div>
          <p className="text-base sm:text-lg font-black font-sans mb-2">
            <span className="bg-accent text-gray-900 px-[2px]">
              Sensibilidade Real e Resultados Concretos
            </span>
          </p>
          <p className="text-sm sm:text-base text-white/90 leading-relaxed font-sans mb-6">
            Como mãe atípica do Enrico e tia de sobrinhos autistas, Cris sente
            na pele a urgência de um Estado eficiente:
          </p>
          <div className="space-y-4">
            <div>
              <p className="text-xl sm:text-2xl font-black text-white font-sans leading-tight">+400 municípios integrados</p>
              <p className="text-xs sm:text-sm text-white/80 font-sans">com sua metodologia de gestão.</p>
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-black text-white font-sans leading-tight">+20 obras publicadas sobre</p>
              <p className="text-xs sm:text-sm text-white/80 font-sans">eficiência pública e integridade.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
