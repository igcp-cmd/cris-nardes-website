export type StickerAsset = {
  id: string;
  title: string;
  imageUrl: string;
  category?: "whatsapp" | "cards";
};

const stickerBaseUrl = `${import.meta.env.BASE_URL}images/stickers/`;
const stickerPackDownloadUrl = `${import.meta.env.BASE_URL}downloads/figurinhas-cris-nardes-10987.zip`;
let cachedStickerFiles: File[] | null = null;
let stickerFilesPromise: Promise<File[]> | null = null;

export const STICKER_PACK: StickerAsset[] = [
  { id: "sticker-01", title: "Boa noite 10987", imageUrl: `${stickerBaseUrl}sticker-01.png`, category: "whatsapp" },
  { id: "sticker-02", title: "Boa tarde 10987", imageUrl: `${stickerBaseUrl}sticker-02.png`, category: "whatsapp" },
  { id: "sticker-03", title: "Bom dia 10987", imageUrl: `${stickerBaseUrl}sticker-03.png`, category: "whatsapp" },
  { id: "sticker-04", title: "Tô fechado com Cris Nardes", imageUrl: `${stickerBaseUrl}sticker-04.png`, category: "whatsapp" },
  { id: "sticker-05", title: "Aqui em casa todo mundo é 10987", imageUrl: `${stickerBaseUrl}sticker-05.png`, category: "whatsapp" },
  { id: "sticker-06", title: "Cris Nardes 10987", imageUrl: `${stickerBaseUrl}sticker-06.png`, category: "whatsapp" },
  { id: "sticker-07", title: "Figurinha oficial 10987", imageUrl: `${stickerBaseUrl}sticker-07.png`, category: "whatsapp" },
  { id: "sticker-08", title: "Mensagem oficial 10987", imageUrl: `${stickerBaseUrl}sticker-08.png`, category: "whatsapp" },
  { id: "sticker-09", title: "Mensagem de campanha 10987", imageUrl: `${stickerBaseUrl}sticker-09.png`, category: "whatsapp" },
  { id: "sticker-10", title: "Apoie Cris Nardes 10987", imageUrl: `${stickerBaseUrl}sticker-10.png`, category: "whatsapp" },
  { id: "sticker-11", title: "Cris Nardes para compartilhar", imageUrl: `${stickerBaseUrl}sticker-11.png`, category: "whatsapp" },
  { id: "sticker-12", title: "Cris Nardes 10987", imageUrl: `${stickerBaseUrl}sticker-12.png`, category: "whatsapp" },
  { id: "sticker-13", title: "Dê um Zoom", imageUrl: `${stickerBaseUrl}sticker-13.png`, category: "cards" },
  { id: "sticker-14", title: "Cada estrada percorrida", imageUrl: `${stickerBaseUrl}sticker-14.png`, category: "cards" },
  { id: "sticker-15", title: "A largada foi dada 10987", imageUrl: `${stickerBaseUrl}sticker-15.png`, category: "cards" },
  { id: "sticker-16", title: "Cada abraço fortalece", imageUrl: `${stickerBaseUrl}sticker-16.png`, category: "cards" },
  { id: "sticker-17", title: "Cada visita guarda histórias", imageUrl: `${stickerBaseUrl}sticker-17.png`, category: "cards" },
];

export function preloadStickerPackFiles() {
  if (cachedStickerFiles) {
    return Promise.resolve(cachedStickerFiles);
  }

  if (stickerFilesPromise) {
    return stickerFilesPromise;
  }

  stickerFilesPromise = Promise.all(
    STICKER_PACK.map(async (sticker) => {
      const response = await fetch(sticker.imageUrl);
      if (!response.ok) {
        throw new Error(`Não foi possível carregar ${sticker.title}`);
      }

      const blob = await response.blob();
      return new File([blob], `${sticker.id}.png`, { type: "image/png" });
    }),
  ).then((files) => {
    cachedStickerFiles = files;
    return files;
  });

  return stickerFilesPromise;
}

export function canSharePreparedStickerPack() {
  if (
    typeof navigator === "undefined" ||
    typeof navigator.share !== "function" ||
    !cachedStickerFiles
  ) {
    return false;
  }

  return typeof navigator.canShare !== "function" || navigator.canShare({ files: cachedStickerFiles });
}

export function sharePreparedStickerPack() {
  if (!canSharePreparedStickerPack() || !cachedStickerFiles) {
    return false;
  }

  return navigator.share({
    title: "Figurinhas Cris Nardes 10987",
    text: "Imagens oficiais da Cris Nardes para enviar pelo WhatsApp.",
    files: cachedStickerFiles,
  });
}

export function downloadSticker(sticker: StickerAsset) {
  const link = document.createElement("a");
  link.href = sticker.imageUrl;
  link.download = `${sticker.id}.png`;
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

export function downloadStickerPack() {
  const link = document.createElement("a");
  link.href = stickerPackDownloadUrl;
  link.download = "figurinhas-cris-nardes-10987.zip";
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();
}