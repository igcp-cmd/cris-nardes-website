import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Share2, Image as ImageIcon, Lock, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  STICKER_PACK,
  canSharePreparedStickerPack,
  downloadSticker,
  downloadStickerPack,
  preloadStickerPackFiles,
  sharePreparedStickerPack,
  type StickerAsset,
} from "@/lib/sticker-pack";

type StickerItem = StickerAsset & {
  description: string;
  isAvailable: boolean;
  category: "whatsapp" | "cards";
};

const STICKER_DATA: StickerItem[] = STICKER_PACK.map((sticker) => ({
  ...sticker,
  description: sticker.category === "cards"
    ? "Card oficial da campanha Cris Nardes 10987 para compartilhar nas redes sociais."
    : "Figurinha oficial Cris Nardes 10987 para compartilhar no WhatsApp.",
  isAvailable: true,
  category: sticker.category ?? "whatsapp",
}));

export default function FigurinhasCollection() {
  const [activeTab, setActiveTab] = useState<"todos" | "whatsapp" | "cards">("todos");
  const [packAction, setPackAction] = useState<"idle" | "loading">("idle");
  const [packStatus, setPackStatus] = useState("");
  const [packReady, setPackReady] = useState(false);
  const [shareAvailable, setShareAvailable] = useState(false);
  
  const filteredData = STICKER_DATA.filter(
    (item) => activeTab === "todos" || item.category === activeTab
  );

  useEffect(() => {
    let isMounted = true;

    preloadStickerPackFiles()
      .then(() => {
        if (isMounted) {
          setPackReady(true);
          setShareAvailable(canSharePreparedStickerPack());
        }
      })
      .catch(() => {
        if (isMounted) {
          setPackReady(true);
          setPackStatus("Use os botões de download individual para salvar as imagens.");
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleAddToWhatsApp = async () => {
    if (!packReady) return;

    setPackAction("loading");
    setPackStatus("");

    try {
      const shareRequest = sharePreparedStickerPack();
      if (shareRequest) {
        await shareRequest;
        setPackStatus("Imagens enviadas para o menu de compartilhamento.");
      } else {
        downloadStickerPack();
        setPackStatus(`O pacote ZIP com as ${STICKER_PACK.length} imagens foi baixado.`);
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        setPackStatus("Compartilhamento cancelado.");
      } else {
        setPackStatus("Não foi possível abrir o compartilhamento. Baixe o pacote ou as imagens individualmente.");
      }
    } finally {
      setPackAction("idle");
    }
  };

  return (
    <section className="py-16 sm:py-24 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent/20 text-primary rounded-full text-xs font-black uppercase tracking-widest mb-6 border border-accent">
              <Download className="w-4 h-4" />
              <span>Material Oficial</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-serif text-primary uppercase leading-[0.9] mb-6">
              Central de <span className="text-primary bg-accent px-2 py-1 inline-block mt-2 shadow-[4px_4px_0px_0px_rgba(23,114,180,0.2)]">Downloads</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground font-sans font-medium">
              Acesse e baixe os materiais da nossa campanha. Compartilhe com amigos, família e mostre seu apoio nas redes sociais.
            </p>

            <div className="mt-8 rounded-xl border-2 border-primary/15 bg-white p-5 text-left shadow-[4px_4px_0px_0px_rgba(23,114,180,0.12)] sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="font-serif text-2xl uppercase leading-none text-primary">Pack oficial</h2>
                  <p className="mt-2 font-sans text-sm font-medium text-muted-foreground">
                    {STICKER_PACK.length} materiais oficiais para baixar e compartilhar no WhatsApp ou nas redes sociais.
                  </p>
                </div>
                <Button
                  type="button"
                  onClick={handleAddToWhatsApp}
                  disabled={!packReady || packAction === "loading"}
                  className="h-12 shrink-0 rounded-sm bg-primary px-5 font-sans text-sm font-black uppercase tracking-wide text-primary-foreground shadow-[3px_3px_0px_0px_rgba(252,255,0,1)] hover:bg-primary/90"
                >
                  {!packReady
                    ? "Preparando..."
                    : packAction === "loading"
                      ? "Abrindo..."
                      : shareAvailable
                         ? "Compartilhar pack"
                        : "Baixar pacote (.zip)"}
                </Button>
              </div>
              <p aria-live="polite" className="mt-3 min-h-5 font-sans text-xs font-semibold text-secondary">
                {packStatus}
              </p>
            </div>
          </motion.div>
          
          {/* Filters */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-wrap justify-center gap-3 mt-10"
          >
            <FilterButton 
              label="Todos" 
              isActive={activeTab === "todos"} 
              onClick={() => setActiveTab("todos")} 
            />
            <FilterButton 
              label="WhatsApp" 
              isActive={activeTab === "whatsapp"} 
              onClick={() => setActiveTab("whatsapp")} 
            />
            <FilterButton 
              label="Redes Sociais" 
              isActive={activeTab === "cards"} 
              onClick={() => setActiveTab("cards")} 
            />
          </motion.div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          <AnimatePresence mode="popLayout">
            {filteredData.length > 0 ? (
              filteredData.map((item, index) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -20 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="h-full"
                >
                  <StickerCard item={item} />
                </motion.div>
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full py-12 flex flex-col items-center justify-center text-center bg-white rounded-2xl border-2 border-dashed border-slate-200"
              >
                <div className="bg-slate-50 p-4 rounded-full mb-4">
                  <AlertCircle className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="text-xl font-serif uppercase text-primary mb-2">Nenhum material encontrado</h3>
                <p className="text-muted-foreground font-sans">Aguarde, em breve adicionaremos novos conteúdos nesta categoria.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function FilterButton({ label, isActive, onClick }: { label: string; isActive: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`px-6 py-3 rounded-md font-sans font-black text-sm uppercase tracking-wider transition-all duration-300 ${
        isActive 
          ? "bg-primary text-primary-foreground shadow-[4px_4px_0px_0px_rgba(252,255,0,1)] translate-y-[-2px]" 
          : "bg-white text-primary border-2 border-slate-200 hover:border-primary hover:text-primary hover:bg-slate-50"
      }`}
    >
      {label}
    </button>
  );
}

function StickerCard({ item }: { item: StickerItem }) {
  const [downloading, setDownloading] = useState(false);
  const [shareStatus, setShareStatus] = useState("");
  
  const handleDownload = () => {
    if (!item.isAvailable) return;
    
    setDownloading(true);
    setTimeout(() => {
      downloadSticker(item);
      setDownloading(false);
    }, 600);
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShareStatus("Link copiado");
      window.setTimeout(() => setShareStatus(""), 2500);
    } catch {
      setShareStatus("Não foi possível copiar");
    }
  };

  return (
    <div className={`group relative bg-white rounded-xl overflow-hidden border-2 ${item.isAvailable ? 'border-primary shadow-[6px_6px_0px_0px_rgba(23,114,180,0.15)] hover:shadow-[8px_8px_0px_0px_rgba(23,114,180,0.25)] hover:-translate-y-1' : 'border-slate-200 shadow-sm'} transition-all duration-300 flex flex-col h-full clip-diagonal`}>
      {/* Image Container */}
      <div className="relative aspect-[4/3] bg-slate-50 flex items-center justify-center p-6 overflow-hidden border-b-2 border-slate-100">
        {/* Subtle background pattern for available items */}
        {item.isAvailable && (
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary to-transparent" />
        )}
        
        {item.isAvailable && item.imageUrl ? (
          <img 
            src={item.imageUrl} 
            alt={item.title}
            className="w-full h-full object-contain filter drop-shadow-xl group-hover:scale-105 transition-transform duration-500 relative z-10"
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-slate-300 relative z-10">
            <ImageIcon className="w-16 h-16 mb-3 opacity-40" />
            <span className="font-serif uppercase tracking-widest text-sm opacity-60">Arte em produção</span>
          </div>
        )}
        
        {/* Availability Badge */}
        <div className="absolute top-4 left-4 z-20">
          {item.isAvailable ? (
            <div className="inline-flex items-center gap-1.5 bg-accent text-accent-foreground px-3 py-1.5 rounded-sm text-xs font-black uppercase tracking-wider shadow-[2px_2px_0px_0px_rgba(23,114,180,0.3)]">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Liberado</span>
            </div>
          ) : (
            <div className="inline-flex items-center gap-1.5 bg-slate-200 text-slate-600 px-3 py-1.5 rounded-sm text-xs font-black uppercase tracking-wider shadow-[2px_2px_0px_0px_rgba(0,0,0,0.1)]">
              <Lock className="w-3.5 h-3.5" />
              <span>Em Breve</span>
            </div>
          )}
        </div>
      </div>
      
      {/* Content */}
      <div className="p-6 flex-1 flex flex-col bg-white">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] font-black uppercase tracking-widest text-primary bg-primary/10 px-2 py-1 rounded-sm">
            {item.category === "whatsapp" ? "Pacote WhatsApp" : "Card Redes Sociais"}
          </span>
        </div>
        <h3 className="text-2xl font-serif text-primary uppercase leading-tight mb-3 group-hover:text-secondary transition-colors">{item.title}</h3>
        <p className="text-sm text-muted-foreground font-sans font-medium mb-6 flex-1 line-clamp-3">
          {item.description}
        </p>
        
        {/* Actions */}
        <div className="flex items-center gap-3 pt-5 border-t-2 border-slate-50 mt-auto">
          <Button 
            className={`flex-1 font-sans font-black text-sm uppercase tracking-widest h-12 rounded-sm transition-all duration-300 ${
              item.isAvailable 
                 ? 'bg-primary hover:bg-primary/90 text-primary-foreground cursor-pointer shadow-[3px_3px_0px_0px_rgba(252,255,0,1)] active:translate-y-[2px] active:shadow-[1px_1px_0px_0px_rgba(252,255,0,1)]'
                : 'bg-slate-100 text-slate-400 hover:bg-slate-100 cursor-not-allowed'
            }`}
            disabled={!item.isAvailable || downloading}
            onClick={handleDownload}
          >
            {downloading ? (
              <span className="flex items-center gap-2">
                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}>
                  <Download className="w-4 h-4" />
                </motion.div>
                Baixando...
              </span>
            ) : item.isAvailable ? (
              <span className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                Baixar Grátis
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Lock className="w-4 h-4" />
                Aguarde
              </span>
            )}
          </Button>
          
          <Button 
            variant="outline" 
            size="icon" 
            disabled={!item.isAvailable}
            className={`h-12 w-12 rounded-sm border-2 ${
              item.isAvailable 
                ? "border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground hover:border-primary" 
                : "border-slate-200 text-slate-300"
            }`}
            title="Compartilhar link"
             onClick={handleShare}
          >
            <Share2 className="w-5 h-5" />
          </Button>
        </div>
         <p aria-live="polite" className="sr-only">{shareStatus}</p>
      </div>
    </div>
  );
}
