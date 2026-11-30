import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Copy, ExternalLink, Instagram, Link2, Mail, Share2, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import EditorialHeader from "@/components/EditorialHeader";
import Footer from "@/components/Footer";
import articleImage from "@assets/noticia-moro.jpeg";

const ARTICLE_TITLE = "Moro dá selo de aprovação à ‘Lava Jato’ de Cris Nardes no DF";
const ARTICLE_DESCRIPTION = "Ex-juiz da Lava Jato endossa proposta de combate à corrupção e cita a necessidade de reforçar os controles públicos.";
const ORIGINAL_SOURCE_URL = "https://diariodopoder.com.br/brasil-e-regioes/distrito-federal/e01-distrito-federal/moro-da-selo-de-aprovacao-a-lava-jato-de-cris-nardes-no-df";
const INSTAGRAM_URL = "https://instagram.com/crisnardesdf";
const WHATSAPP_URL = "https://wa.me/5561991979910";

function ArticleMeta() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${ARTICLE_TITLE} | Cris Nardes`;

    const metadata = [
      { name: "description", content: ARTICLE_DESCRIPTION },
      { property: "og:title", content: ARTICLE_TITLE },
      { property: "og:description", content: ARTICLE_DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:image", content: articleImage },
      { property: "article:published_time", content: "2026-06-15T18:02:00-03:00" },
    ];
    const created = metadata.map((attributes) => {
      const meta = document.createElement("meta");
      Object.entries(attributes).forEach(([key, value]) => meta.setAttribute(key, value));
      meta.dataset.articleMeta = "moro";
      document.head.appendChild(meta);
      return meta;
    });

    return () => {
      document.title = previousTitle;
      created.forEach((meta) => meta.remove());
    };
  }, []);

  return null;
}

function ShareButton({
  href,
  label,
  icon: Icon,
  colorClass,
  hoverClass,
}: {
  href: string;
  label: string;
  icon: any;
  colorClass: string;
  hoverClass: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={label}
      className={`group flex h-11 flex-1 items-center justify-center gap-2 rounded-md bg-[#f5f5f5] text-slate-700 transition-colors ${hoverClass}`}
    >
      <Icon className={`h-[18px] w-[18px] ${colorClass} transition-colors group-hover:text-white`} />
    </a>
  );
}

function ShareActionButton({ onShare, isOpen }: { onShare: () => void; isOpen: boolean }) {
  return (
    <button
      type="button"
      onClick={onShare}
      aria-label="Compartilhar matéria"
      aria-expanded={isOpen}
      aria-controls="article-share-panel"
      title="Compartilhar matéria"
      className="group flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#f5f5f5] text-slate-700 transition-colors hover:bg-[#4b5563] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
    >
      <Share2 className="h-[18px] w-[18px] text-slate-600 transition-colors group-hover:text-white" />
    </button>
  );
}

function SharePanel({
  shareUrl,
  status,
  onClose,
  onCopy,
  onNativeShare,
}: {
  shareUrl: string;
  status: string;
  onClose: () => void;
  onCopy: () => void;
  onNativeShare: () => void;
}) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeButtonRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const encodedText = encodeURIComponent(`${ARTICLE_TITLE} — ${shareUrl}`);

  return (
    <>
      <button
        type="button"
        aria-label="Fechar painel de compartilhamento"
        onClick={onClose}
        className="fixed inset-0 z-40 cursor-default bg-slate-950/10"
      />
      <div
        id="article-share-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="share-panel-title"
        className="absolute right-0 top-[calc(100%+12px)] z-50 w-[min(360px,calc(100vw-2rem))] rounded-[10px] border border-slate-200 bg-white p-4 text-left shadow-[0_18px_50px_rgba(15,23,42,0.2)] sm:p-5"
      >
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 id="share-panel-title" className="font-sans text-sm font-bold text-slate-900">
            Compartilhar link
          </h2>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar compartilhamento"
            className="rounded-full p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 flex items-center gap-3 rounded-md bg-[#f5f6f7] p-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary text-sm font-extrabold text-white">
            CN
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-sans text-xs font-bold text-slate-800">Cris Nardes</p>
            <p className="mt-1 truncate font-sans text-[11px] text-slate-500">{shareUrl}</p>
          </div>
          <button
            type="button"
            onClick={onCopy}
            aria-label="Copiar link da matéria"
            className="rounded-md p-2 text-slate-500 transition-colors hover:bg-white hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {status === "Link copiado" ? <Check className="h-4 w-4 text-secondary" /> : <Copy className="h-4 w-4" />}
          </button>
        </div>

        <p className="mb-3 mt-5 font-sans text-xs font-bold text-slate-600">Compartilhar usando</p>
        <div className="grid grid-cols-4 gap-2">
          <a
            href={`https://api.whatsapp.com/send?text=${encodedText}`}
            target="_blank"
            rel="noreferrer noopener"
            className="group flex min-w-0 flex-col items-center gap-1.5 rounded-md p-2 text-center transition-colors hover:bg-[#25D366]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#25D366]/10 text-[#25D366] transition-colors group-hover:bg-[#25D366] group-hover:text-white">
              <FaWhatsapp className="h-5 w-5" />
            </span>
            <span className="truncate font-sans text-[10px] font-semibold text-slate-600">WhatsApp</span>
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="group flex min-w-0 flex-col items-center gap-1.5 rounded-md p-2 text-center transition-colors hover:bg-[#E1306C]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E1306C]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#E1306C]/10 text-[#E1306C] transition-colors group-hover:bg-[#E1306C] group-hover:text-white">
              <Instagram className="h-5 w-5" />
            </span>
            <span className="truncate font-sans text-[10px] font-semibold text-slate-600">Instagram</span>
          </a>
          <a
            href={`mailto:?subject=${encodeURIComponent(ARTICLE_TITLE)}&body=${encodedText}`}
            className="group flex min-w-0 flex-col items-center gap-1.5 rounded-md p-2 text-center transition-colors hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
              <Mail className="h-5 w-5" />
            </span>
            <span className="truncate font-sans text-[10px] font-semibold text-slate-600">E-mail</span>
          </a>
          <button
            type="button"
            onClick={onCopy}
            className="group flex min-w-0 flex-col items-center gap-1.5 rounded-md p-2 text-center transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-slate-100 text-slate-600 transition-colors group-hover:bg-slate-700 group-hover:text-white">
              <Link2 className="h-5 w-5" />
            </span>
            <span className="truncate font-sans text-[10px] font-semibold text-slate-600">Copiar</span>
          </button>
        </div>

        {typeof navigator !== "undefined" && typeof navigator.share === "function" && (
          <button
            type="button"
            onClick={onNativeShare}
            className="mt-4 flex min-h-10 w-full items-center justify-center gap-2 rounded-md border border-slate-200 font-sans text-xs font-bold text-slate-700 transition-colors hover:border-primary hover:bg-primary/5 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Share2 className="h-4 w-4" />
            Mais opções de compartilhamento
          </button>
        )}

        <p aria-live="polite" className="mt-3 min-h-4 text-center font-sans text-[11px] font-semibold text-secondary">
          {status}
        </p>
      </div>
    </>
  );
}

export default function MoroArticlePage() {
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [shareStatus, setShareStatus] = useState("");
  const [shareOpen, setShareOpen] = useState(false);
  const shareUrl = typeof window !== "undefined" ? window.location.href : "";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setShareStatus("Link copiado");
      window.setTimeout(() => setShareStatus(""), 2500);
    } catch {
      setShareStatus("Não foi possível copiar o link");
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: ARTICLE_TITLE,
          text: ARTICLE_DESCRIPTION,
          url: shareUrl,
        });
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
      }
      return;
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-white selection:bg-primary/20 selection:text-slate-900">
      <ArticleMeta />
      <EditorialHeader />

      <main className="flex-1 pb-16 pt-8 sm:pt-12">
        <article className="mx-auto w-full max-w-[740px] px-4 sm:px-6">

          <header className="mb-6">
            <h1 className="font-sans text-[32px] font-bold leading-[1.1] tracking-tight text-slate-900 sm:text-[40px] md:text-[44px]">
              {ARTICLE_TITLE}
            </h1>
            <p className="mt-4 font-sans text-lg leading-[1.4] text-slate-600 sm:text-xl">
              {ARTICLE_DESCRIPTION}
            </p>

            <div className="mt-6 border-b border-slate-200 pb-4">
              <p className="font-sans text-[14px] text-slate-700">
                Por <strong className="font-bold text-primary">Mael Belfort</strong>, Diário do Poder — Brasília
              </p>
              <p className="mt-1 font-sans text-[13px] text-slate-500">
                15/06/2026 18h02
              </p>
            </div>
          </header>

          <div className="mb-8 flex gap-3">
            <ShareButton
              href={INSTAGRAM_URL}
              label="Instagram"
              icon={Instagram}
              colorClass="text-[#E1306C]"
              hoverClass="hover:bg-[#E1306C]"
            />
            <ShareButton
              href={WHATSAPP_URL}
              label="WhatsApp"
              icon={FaWhatsapp}
              colorClass="text-[#25D366]"
              hoverClass="hover:bg-[#25D366]"
            />
            <div className="relative flex-1">
              <ShareActionButton onShare={() => setShareOpen((open) => !open)} isOpen={shareOpen} />
              {shareOpen && (
                <SharePanel
                  shareUrl={shareUrl}
                  status={shareStatus}
                  onClose={() => setShareOpen(false)}
                  onCopy={handleCopy}
                  onNativeShare={handleNativeShare}
                />
              )}
            </div>
          </div>

          <div className="mb-8 overflow-hidden rounded-[10px] border border-[#d8d8d8] bg-white">
            <button
              type="button"
              aria-expanded={summaryOpen}
              aria-controls="article-summary"
              onClick={() => setSummaryOpen((open) => !open)}
              className="flex min-h-14 w-full items-center justify-between bg-white px-4 py-3.5 text-left transition-colors hover:bg-[#fafafa] sm:px-5"
            >
              <span className="font-sans text-[15px] font-bold text-slate-900">
                {summaryOpen ? "Resumo" : "Ver resumo"}
              </span>
              <span className="flex h-[18px] w-[18px] items-center justify-center rounded-[3px] bg-[#f0f0f0]">
                <ChevronDown className={`h-3 w-3 text-slate-500 transition-transform duration-200 ${summaryOpen ? "rotate-180" : ""}`} />
              </span>
            </button>
            {summaryOpen && (
              <div id="article-summary" className="border-t border-slate-200 bg-white px-5 py-4">
                <ul className="space-y-2.5 font-sans text-[14.5px] leading-relaxed text-slate-700">
                  <li className="flex gap-3">
                     <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    Sérgio Moro apoiou a proposta de Cris Nardes de reforçar o combate à corrupção no Distrito Federal.
                  </li>
                  <li className="flex gap-3">
                     <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    O senador destacou a importância de melhorar os controles públicos e prevenir desvios.
                  </li>
                  <li className="flex gap-3">
                     <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    A proposta está ligada à defesa de mais transparência, governança e responsabilização na gestão pública.
                  </li>
                </ul>
              </div>
            )}
          </div>

          <figure className="mb-8">
              <div className="overflow-hidden rounded-[10px] bg-slate-100">
              <img
                src={articleImage}
                alt="Sérgio Moro e Cris Nardes lado a lado"
                className="h-auto w-full object-cover"
                fetchPriority="high"
              />
            </div>
            <figcaption className="mt-2 font-sans text-[13px] leading-relaxed text-slate-500">
              Sérgio Moro ao lado de Cris Nardes. A imagem registra o apoio à proposta de reforçar o combate à corrupção no Distrito Federal. (Foto: Divulgação)
            </figcaption>
          </figure>

          <div className="font-sans text-[18px] leading-[1.65] text-[#333333] sm:text-[19px]">
            <p className="mb-6">
              A proposta de criação de uma “Lava Jato” no Distrito Federal, lançada por Cris Nardes, <span className="bg-primary/10 px-1 font-semibold text-slate-900">recebeu o apoio do senador Sérgio Moro</span>. O ex-juiz, que atuou na primeira instância dos processos relacionados à operação, destacou a importância de fortalecer mecanismos de prevenção e controle na administração pública.
            </p>

            <p className="mb-6">
              Ao comentar a iniciativa, Moro afirmou que Cris Nardes defende o combate à corrupção e pode atuar pela melhoria dos controles públicos e pela prevenção de desvios. A declaração reforça uma das principais bandeiras apresentadas pela candidata: ampliar a transparência e a responsabilidade na gestão do Distrito Federal.
            </p>

            <div className="my-8 border-l-[5px] border-primary bg-slate-50 py-4 pl-5 pr-4 sm:my-10">
              <p className="text-[20px] font-bold italic leading-snug text-slate-900 sm:text-[22px]">
                “A Cris Nardes está defendendo o combate à corrupção, uma mini Lava Jato aqui no Distrito Federal.”
              </p>
              <p className="mt-3 text-[14px] font-bold uppercase tracking-wider text-slate-500">
                — Sérgio Moro
              </p>
            </div>

            <p className="mb-6">
              A discussão também ocorre em meio às investigações sobre possíveis fraudes envolvendo o Banco de Brasília (BRB) e o Banco Master. Segundo a matéria original, o cenário aumentou a pressão por uma apuração rigorosa de contratos, contas e mecanismos de governança pública.
            </p>

            <p className="mb-6">
              Cris Nardes afirma que, caso as investigações confirmem irregularidades, pretende atuar para fortalecer o combate à corrupção e a responsabilização dos envolvidos. A proposta faz parte de sua defesa por uma administração mais eficiente, transparente e orientada por controles institucionais.
            </p>
          </div>

          <footer className="mt-12 border-t border-slate-200 pt-8">
            <h3 className="mb-4 font-sans text-lg font-bold text-slate-900">Mais sobre o assunto</h3>
            <a
              href={ORIGINAL_SOURCE_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="group flex items-center justify-between rounded-lg border border-slate-200 p-4 transition-colors hover:bg-slate-50"
            >
              <div>
                <p className="font-sans text-[13px] font-bold uppercase tracking-wider text-primary">Fonte original</p>
                <p className="mt-1 font-sans text-[15px] font-semibold text-slate-800 group-hover:underline">
                  Leia a matéria completa no Diário do Poder
                </p>
              </div>
              <ExternalLink className="h-5 w-5 text-slate-400 group-hover:text-primary" />
            </a>
          </footer>
        </article>
      </main>

      <Footer />
    </div>
  );
}
