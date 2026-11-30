import { useEffect, useRef, useState, type ComponentType, type RefObject } from "react";
import { useRoute, Link } from "wouter";
import { Check, ChevronDown, Copy, ExternalLink, Instagram, Link2, Mail, Share2, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import EditorialHeader from "@/components/EditorialHeader";
import Footer from "@/components/Footer";
import { news, type NewsItem } from "@/components/Noticias";
import { ARTICLE_CONTENT, type ArticleContent } from "@/lib/article-content";

const INSTAGRAM_URL = "https://instagram.com/crisnardesdf";
type ArticleWithContent = {
  item: NewsItem;
  content: ArticleContent;
};

function findArticle(slug: string): ArticleWithContent | null {
  const item = news.find((candidate) => candidate.internalPath?.split("/").pop() === slug);
  if (!item || item.type !== "article" || !item.internalPath) return null;

  const content = ARTICLE_CONTENT[slug];
  if (!content) return null;

  return { item, content };
}

function ArticleMeta({ article }: { article: ArticleWithContent }) {
  const { item, content } = article;

  useEffect(() => {
    const previousTitle = document.title;
    const title = `${item.title} | Cris Nardes`;
    const publishedMatch = content.publishedAt.match(/(\d{2})\/(\d{2})\/(\d{4}) (\d{2})h(\d{2})/);
    const publishedTime = publishedMatch
      ? `${publishedMatch[3]}-${publishedMatch[2]}-${publishedMatch[1]}T${publishedMatch[4]}:${publishedMatch[5]}:00-03:00`
      : "";
    const canonicalUrl = window.location.href;
    const imageUrl = item.thumbnail ? new URL(item.thumbnail, window.location.origin).href : "";
    document.title = title;

    const metadata: Array<{ name?: string; property?: string; content: string }> = [
      { name: "description", content: content.description },
      { property: "og:title", content: item.title },
      { property: "og:description", content: content.description },
      { property: "og:type", content: "article" },
      { property: "og:image", content: imageUrl },
      { property: "og:url", content: canonicalUrl },
      { property: "article:published_time", content: publishedTime },
    ];
    const managedMetadata = metadata.map((attributes) => {
      const attributeName = attributes.name ? "name" : "property";
      const attributeValue = attributes.name || attributes.property || "";
      const existing = document.head.querySelector<HTMLMetaElement>(
        `meta[${attributeName}="${attributeValue}"]`,
      );
      const meta = existing || document.createElement("meta");
      const previousContent = existing?.getAttribute("content");

      Object.entries(attributes).forEach(([key, value]) => meta.setAttribute(key, value));
      if (!existing) {
        meta.dataset.articleMeta = item.internalPath || "article";
        document.head.appendChild(meta);
      }

      return { meta, wasCreated: !existing, previousContent };
    });
    const existingCanonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const canonical = existingCanonical || document.createElement("link");
    const previousCanonicalHref = existingCanonical?.getAttribute("href");
    canonical.rel = "canonical";
    canonical.href = canonicalUrl;
    if (!existingCanonical) {
      canonical.dataset.articleMeta = item.internalPath || "article";
      document.head.appendChild(canonical);
    }

    return () => {
      document.title = previousTitle;
      managedMetadata.forEach(({ meta, wasCreated, previousContent }) => {
        if (wasCreated) {
          meta.remove();
        } else if (previousContent === null || previousContent === undefined) {
          meta.removeAttribute("content");
        } else {
          meta.setAttribute("content", previousContent);
        }
      });
      if (!existingCanonical) {
        canonical.remove();
      } else if (previousCanonicalHref === null || previousCanonicalHref === undefined) {
        canonical.removeAttribute("href");
      } else {
        canonical.setAttribute("href", previousCanonicalHref);
      }
    };
  }, [content.description, content.publishedAt, item.internalPath, item.title, item.thumbnail]);

  return null;
}

function ShareButton({
  href,
  label,
  Icon,
  colorClass,
  hoverClass,
}: {
  href: string;
  label: string;
  Icon: ComponentType<{ className?: string }>;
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

function ShareActionButton({
  onShare,
  isOpen,
  buttonRef,
}: {
  onShare: () => void;
  isOpen: boolean;
  buttonRef: RefObject<HTMLButtonElement | null>;
}) {
  return (
    <button
      ref={buttonRef}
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
  article,
  shareUrl,
  status,
  onClose,
  onCopy,
  onNativeShare,
  returnFocusRef,
}: {
  article: ArticleWithContent;
  shareUrl: string;
  status: string;
  onClose: () => void;
  onCopy: () => void;
  onNativeShare: () => void;
  returnFocusRef: RefObject<HTMLButtonElement | null>;
}) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const encodedText = encodeURIComponent(`${article.item.title} — ${shareUrl}`);

  useEffect(() => {
    closeButtonRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      returnFocusRef.current?.focus();
    };
  }, [onClose, returnFocusRef]);

  return (
    <>
      <button
        type="button"
        aria-label="Fechar painel de compartilhamento"
        onClick={onClose}
        className="fixed inset-0 z-40 cursor-default bg-slate-950/10"
      />
      <div
        ref={panelRef}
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
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary text-sm font-extrabold text-white">CN</div>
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
            href={`mailto:?subject=${encodeURIComponent(article.item.title)}&body=${encodedText}`}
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

        <p aria-live="polite" className="mt-3 min-h-4 text-center font-sans text-[11px] font-semibold text-secondary">{status}</p>
      </div>
    </>
  );
}

function MissingArticle() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white">
      <EditorialHeader />
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-20 text-center">
        <h1 className="font-sans text-3xl font-bold text-slate-900">Notícia não encontrada</h1>
        <Link href="/noticias" className="mt-6 inline-flex items-center rounded-md bg-primary px-5 py-3 font-sans text-sm font-bold text-white">
          Voltar para notícias
        </Link>
      </main>
      <Footer />
    </div>
  );
}

export default function ArticlePage() {
  const [, params] = useRoute("/noticias/:slug");
  const article = params?.slug ? findArticle(params.slug) : null;
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [shareStatus, setShareStatus] = useState("");
  const [shareOpen, setShareOpen] = useState(false);
  const shareTriggerRef = useRef<HTMLButtonElement>(null);

  if (!article) return <MissingArticle />;

  const shareUrl = typeof window !== "undefined" ? window.location.href : "";
  const { item, content } = article;
  const whatsappShareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(`${item.title} — ${shareUrl}`)}`;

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
    if (!navigator.share) return;
    try {
      await navigator.share({
        title: item.title,
        text: content.description,
        url: shareUrl,
      });
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-white selection:bg-primary/20 selection:text-slate-900">
      <ArticleMeta article={article} />
      <EditorialHeader />

      <main className="flex-1 pb-16 pt-8 sm:pt-12">
        <article className="mx-auto w-full max-w-[740px] px-4 sm:px-6">
          <header className="mb-6">
            <h1 className="font-sans text-[32px] font-bold leading-[1.1] tracking-tight text-slate-900 sm:text-[40px] md:text-[44px]">{item.title}</h1>
            <p className="mt-4 font-sans text-lg leading-[1.4] text-slate-600 sm:text-xl">{content.description}</p>

            <div className="mt-6 border-b border-slate-200 pb-4">
              <p className="font-sans text-[14px] text-slate-700">
                Por <strong className="font-bold text-primary">Redação Cris Nardes</strong>, {item.source} — Brasília
              </p>
              <p className="mt-1 font-sans text-[13px] text-slate-500">{content.publishedAt}</p>
            </div>
          </header>

          <div className="mb-8 flex gap-3">
            <ShareButton href={INSTAGRAM_URL} label="Abrir o Instagram de Cris Nardes" Icon={Instagram} colorClass="text-[#E1306C]" hoverClass="hover:bg-[#E1306C]" />
            <ShareButton href={whatsappShareUrl} label="Compartilhar matéria no WhatsApp" Icon={FaWhatsapp} colorClass="text-[#25D366]" hoverClass="hover:bg-[#25D366]" />
            <div className="relative flex-1">
              <ShareActionButton
                onShare={() => setShareOpen((open) => !open)}
                isOpen={shareOpen}
                buttonRef={shareTriggerRef}
              />
              {shareOpen && (
                <SharePanel
                  article={article}
                  shareUrl={shareUrl}
                  status={shareStatus}
                  onClose={() => setShareOpen(false)}
                  onCopy={handleCopy}
                  onNativeShare={handleNativeShare}
                  returnFocusRef={shareTriggerRef}
                />
              )}
            </div>
          </div>

          <div className="mb-8 overflow-hidden rounded-[10px] border border-[#d8d8d8] bg-white">
            <button
              type="button"
              aria-expanded={summaryOpen}
              aria-controls={summaryOpen ? "article-summary" : undefined}
              onClick={() => setSummaryOpen((open) => !open)}
              className="flex min-h-14 w-full items-center justify-between bg-white px-4 py-3.5 text-left transition-colors hover:bg-[#fafafa] sm:px-5"
            >
              <span className="font-sans text-[15px] font-bold text-slate-900">{summaryOpen ? "Resumo" : "Ver resumo"}</span>
              <span className="flex h-[18px] w-[18px] items-center justify-center rounded-[3px] bg-[#f0f0f0]">
                <ChevronDown className={`h-3 w-3 text-slate-500 transition-transform duration-200 ${summaryOpen ? "rotate-180" : ""}`} />
              </span>
            </button>
            {summaryOpen && (
              <div id="article-summary" className="border-t border-slate-200 bg-white px-5 py-4">
                <ul className="space-y-2.5 font-sans text-[14.5px] leading-relaxed text-slate-700">
                  {content.summary.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <figure className="mb-8">
            <div className="overflow-hidden rounded-[10px] bg-slate-100">
              {item.thumbnail ? (
                <img src={item.thumbnail} alt={item.title} className="h-auto w-full object-cover" fetchPriority="high" />
              ) : (
                <div className="flex aspect-video items-center justify-center bg-primary text-white">Cris Nardes</div>
              )}
            </div>
            <figcaption className="mt-2 font-sans text-[13px] leading-relaxed text-slate-500">{content.caption}</figcaption>
          </figure>

          <div className="font-sans text-[18px] leading-[1.65] text-[#333333] sm:text-[19px]">
            {content.paragraphs.slice(0, 2).map((paragraph) => (
              <p key={paragraph} className="mb-6">{paragraph}</p>
            ))}

            <div className="my-8 border-l-[5px] border-primary bg-slate-50 py-4 pl-5 pr-4 sm:my-10">
              <p className="text-[20px] font-bold italic leading-snug text-slate-900 sm:text-[22px]">“{content.quote}”</p>
              <p className="mt-3 text-[14px] font-bold uppercase tracking-wider text-slate-500">— {content.quoteAuthor}</p>
            </div>

            {content.paragraphs.slice(2).map((paragraph) => (
              <p key={paragraph} className="mb-6">{paragraph}</p>
            ))}
          </div>

          <footer className="mt-12 border-t border-slate-200 pt-8">
            <h3 className="mb-4 font-sans text-lg font-bold text-slate-900">Mais sobre o assunto</h3>
            <a
              href={item.url}
              target="_blank"
              rel="noreferrer noopener"
              className="group flex items-center justify-between rounded-lg border border-slate-200 p-4 transition-colors hover:bg-slate-50"
            >
              <div>
                <p className="font-sans text-[13px] font-bold uppercase tracking-wider text-primary">Fonte original</p>
                <p className="mt-1 font-sans text-[15px] font-semibold text-slate-800 group-hover:underline">Leia a matéria completa em {item.domain}</p>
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