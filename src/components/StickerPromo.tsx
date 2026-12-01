import { useEffect, useRef, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Download, Smartphone } from "lucide-react";
import { preloadStickerPackFiles, sharePreparedStickerPack } from "@/lib/sticker-pack";

const stickerAsset = `${import.meta.env.BASE_URL}images/SITE_7_1787867096688.webp`;

export default function StickerPromo() {
  const sectionRef = useRef<HTMLElement>(null);

  // As figurinhas somam ~11 MB e precisam estar prontas antes do clique
  // (exigência do navigator.share). Começam a baixar no primeiro scroll da
  // página: quem sai sem rolar não paga o download, e quem rola tem todo o
  // caminho até esta seção para os arquivos chegarem. O observer cobre o caso
  // em que a seção já aparece sem nenhum scroll.
  useEffect(() => {
    let observer: IntersectionObserver | undefined;

    function stopWaiting() {
      window.removeEventListener("scroll", startPreload);
      observer?.disconnect();
    }

    function startPreload() {
      stopWaiting();
      void preloadStickerPackFiles().catch(() => undefined);
    }

    window.addEventListener("scroll", startPreload, { once: true, passive: true });

    const section = sectionRef.current;
    if (section && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) startPreload();
        },
        { rootMargin: "100% 0px" },
      );
      observer.observe(section);
    }

    return stopWaiting;
  }, []);

  const handleCollectionAction = (event: MouseEvent<HTMLAnchorElement>) => {
    const shareRequest = sharePreparedStickerPack();
    if (!shareRequest) return;

    event.preventDefault();
    void shareRequest.catch(() => {
        window.location.href = `${import.meta.env.BASE_URL}figurinhas`;
    });
  };

  return (
    <section ref={sectionRef} className="w-full overflow-hidden bg-white">
      <div className="relative">
        <img
          src={stickerAsset}
          alt=""
          aria-hidden="true"
          className="block h-auto w-full"
        />

        <div className="absolute inset-0 z-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="absolute bottom-[4%] left-[1%] flex w-[19%] flex-col items-start text-primary sm:bottom-[4%] sm:left-[2.5%] sm:w-[16%] lg:bottom-[3%] lg:max-w-[19rem]"
          >
            <div className="mb-1 hidden max-w-full items-center gap-1 rounded-full border border-primary/30 bg-white/90 px-1 py-0.5 text-[clamp(7px,0.65vw,10px)] font-black uppercase tracking-[0.08em] text-primary shadow-sm backdrop-blur-sm sm:inline-flex lg:mb-2 lg:gap-2 lg:px-2 lg:py-1">
              <Smartphone className="h-[clamp(0.7rem,1vw,1rem)] w-[clamp(0.7rem,1vw,1rem)] shrink-0" />
              <span>Material Digital Oficial</span>
            </div>

            <h2 className="mb-1 text-[clamp(0.7rem,2.2vw,2.5rem)] uppercase leading-[0.9] sm:mb-2">
              baixar figurinhas <br />
              <span className="text-primary">para whatsapp e instagram</span>
            </h2>

            <p className="mb-2 hidden max-w-full font-sans text-[clamp(8px,0.8vw,12px)] font-semibold leading-tight text-primary/80 lg:mb-3 lg:block">
              Mostre seu apoio de verdade. Baixe agora as figurinhas exclusivas da Cris Nardes e compartilhe com seus amigos nos grupos.
            </p>

            <div className="flex flex-col items-start gap-2">
              <Link
                href="/figurinhas"
                aria-label="Baixar Coleção"
                onClick={handleCollectionAction}
                className="group inline-flex min-h-10 max-w-full items-center justify-center gap-1 rounded-md bg-accent px-1.5 py-1 font-sans text-[clamp(0.5625rem,0.75vw,0.75rem)] font-black uppercase leading-none tracking-[0.02em] text-accent-foreground shadow-[2px_2px_0px_0px_rgba(0,0,0,0.2)] transition-all duration-300 hover:-translate-y-1 hover:bg-primary hover:text-white hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,0.15)] active:translate-y-0 sm:min-h-0 sm:gap-2 sm:px-3 sm:py-2 lg:text-[clamp(9px,0.75vw,12px)]"
              >
                <span>Baixar Coleção</span>
                <Download className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-y-0.5 lg:h-[clamp(0.75rem,1vw,1rem)] lg:w-[clamp(0.75rem,1vw,1rem)]" />
              </Link>
              <span className="hidden max-w-full items-center gap-2 font-sans text-[clamp(7px,0.65vw,10px)] font-bold uppercase tracking-[0.08em] text-primary/75 lg:inline-flex">
                <Download className="h-[clamp(0.7rem,1vw,1rem)] w-[clamp(0.7rem,1vw,1rem)] shrink-0 text-secondary" />
                Grátis para compartilhar
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
