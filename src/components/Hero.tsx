import { motion } from "framer-motion";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";

// Hero images served from public/ — stable URLs that browser can preload before JS runs
const BASE = import.meta.env.BASE_URL; // guaranteed trailing slash by Vite
const imgDesktopComposite = `${BASE}hero/hero-novo-desktop-atualizado.webp`;
const imgMobileBase = `${BASE}hero/hero-novo-mobile-base-v2.webp`;
const imgMobileWoman = `${BASE}hero/hero-novo-mobile-woman.webp`;
const imgMobileMessage = `${BASE}hero/hero-novo-mobile-message.png`;

export default function Hero() {
  return (
    <section className="pt-16 sm:pt-20 bg-primary w-full overflow-hidden flex justify-center">

      {/*
       * ─── DESKTOP / TABLET (md+ = 768px+) ──────────────────────────────────────
       * Single flattened composite = designer's exact output.
       * The supplied reference is 12992:4724, so its native ratio is preserved
       * at every viewport width.
       * CTA buttons float over it as the only interactive overlay.
       */}
      <div
        className="hidden md:block w-full max-w-[1920px] relative"
        style={{ aspectRatio: "12992/4724" }}
      >

        {/* Full composite image */}
        <img
          src={imgDesktopComposite}
          className="absolute inset-0 w-full h-full object-cover object-center"
          alt="Cris Nardes — Candidata a Deputada Distrital no Distrito Federal."
          draggable={false}
          fetchPriority="high"
          decoding="async"
        />

        {/* CTA buttons — overlay on the right blue panel */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="absolute top-[72%] left-[62%] right-[1%] flex justify-center gap-2 md:gap-3 z-10"
        >
          <a
            href="https://wa.me/5561991979910"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-1.5 md:gap-2 bg-accent text-primary
              px-3 md:px-5 xl:px-6 py-2 md:py-2.5 xl:py-3 min-h-[36px] md:min-h-[44px] xl:min-h-[48px] rounded-none font-sans font-black
              text-xs md:text-sm xl:text-base uppercase tracking-wide transform -skew-x-6 hover:-translate-y-1
              transition-transform shadow-[3px_3px_0px_0px_rgba(23,114,180,0.6)] md:shadow-[4px_4px_0px_0px_rgba(23,114,180,0.6)]"
          >
            <FaWhatsapp className="w-3.5 md:w-4 xl:w-5 h-3.5 md:h-4 xl:h-5 shrink-0 skew-x-6" />
            <span className="skew-x-6">WhatsApp</span>
          </a>
          <a
            href="https://instagram.com/crisnardesdf"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-1.5 md:gap-2 bg-accent text-primary
              px-3 md:px-5 xl:px-6 py-2 md:py-2.5 xl:py-3 min-h-[36px] md:min-h-[44px] xl:min-h-[48px] rounded-none font-sans font-black
              text-xs md:text-sm xl:text-base uppercase tracking-wide transform -skew-x-6 hover:-translate-y-1
              transition-transform shadow-[3px_3px_0px_0px_rgba(23,114,180,0.6)] md:shadow-[4px_4px_0px_0px_rgba(23,114,180,0.6)]"
          >
            <FaInstagram className="w-3.5 md:w-4 xl:w-5 h-3.5 md:h-4 xl:h-5 shrink-0 skew-x-6" />
            <span className="skew-x-6">Instagram</span>
          </a>
        </motion.div>
      </div>

      {/*
       * ─── MOBILE ONLY (< md = below 768px) ───────────────────────────────────
        * The mobile composition uses the same supplied layers in a 9:10 canvas.
       * CTA buttons flow naturally below the image — no absolute positioning,
       * no dead space.
       */}
      <div className="md:hidden w-full flex flex-col">

         {/* Mobile composition — same campaign identity, adapted to the narrow viewport */}
         <div className="w-full aspect-[9/10] relative overflow-visible">
          <img
             src={imgMobileBase}
             className="absolute inset-0 w-full h-full"
             alt="Cris Nardes — Candidata a Deputada Distrital no Distrito Federal"
            fetchPriority="high"
            decoding="async"
            draggable={false}
          />
           <img
             src={imgMobileWoman}
             className="absolute z-10 h-auto"
             style={{ width: "91.6667%", left: "4.1667%", bottom: "0" }}
             alt=""
             aria-hidden="true"
             decoding="async"
             draggable={false}
           />
           <img
             src={imgMobileMessage}
             className="absolute z-20 h-auto"
             style={{ width: "75.9259%", left: "12.037%", top: "77.0833%" }}
             alt="Corrupção no DF não"
             decoding="async"
             draggable={false}
           />
        </div>

        {/* CTA buttons — normal flow, flush below image */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col gap-3 px-6 pt-4 pb-6"
        >
          <a
            href="https://wa.me/5561991979910"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2
              bg-accent text-primary px-3 py-3.5 min-h-[48px] rounded-none
              font-sans font-black text-sm uppercase tracking-wide
              transform -skew-x-6 hover:-translate-y-1 transition-transform
              shadow-[4px_4px_0px_0px_rgba(23,114,180,0.6)]"
          >
            <FaWhatsapp className="w-5 h-5 shrink-0 skew-x-6" />
            <span className="skew-x-6">WhatsApp</span>
          </a>
          <a
            href="https://instagram.com/crisnardesdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2
              bg-accent text-primary px-3 py-3.5 min-h-[48px] rounded-none
              font-sans font-black text-sm uppercase tracking-wide
              transform -skew-x-6 hover:-translate-y-1 transition-transform
              shadow-[4px_4px_0px_0px_rgba(23,114,180,0.6)]"
          >
            <FaInstagram className="w-5 h-5 shrink-0 skew-x-6" />
            <span className="skew-x-6">Instagram</span>
          </a>
        </motion.div>

      </div>

    </section>
  );
}
