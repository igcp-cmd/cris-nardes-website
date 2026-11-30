import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Instagram, Facebook, Menu, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
const logo = `${import.meta.env.BASE_URL}hero/logo-principal.webp`;
const homePath = import.meta.env.BASE_URL;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 bg-primary border-b-[6px] border-accent text-white shadow-xl"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        <a
          href={homePath}
          aria-label="Voltar para a página inicial"
          className="flex items-center cursor-pointer"
        >
          <img
            src={logo}
            alt="Cris Nardes"
            className="h-10 sm:h-12 w-auto"
            fetchPriority="high"
          />
        </a>
        
        {/* Desktop Nav — visible from md (768px+) */}
        <nav className="hidden md:flex items-center gap-3 lg:gap-5">
           <a href={`${homePath}#sobre`} className="font-sans font-bold uppercase tracking-widest text-[11px] lg:text-sm hover:text-accent transition-colors">Sobre</a>
           <a href={`${homePath}#bandeiras`} className="font-sans font-bold uppercase tracking-widest text-[11px] lg:text-sm hover:text-accent transition-colors">Bandeiras</a>
           <a href={`${homePath}propostas`} className="font-sans font-bold uppercase tracking-widest text-[11px] lg:text-sm hover:text-accent transition-colors">Propostas</a>
           <a href={`${homePath}#noticias`} className="font-sans font-bold uppercase tracking-widest text-[11px] lg:text-sm hover:text-accent transition-colors">Notícias</a>
           <a href={`${homePath}figurinhas`} className="font-sans font-bold uppercase tracking-widest text-[11px] lg:text-sm hover:text-accent transition-colors">Figurinhas</a>
          <div className="flex items-center gap-3 lg:gap-4 ml-2 lg:ml-4 pl-4 lg:pl-6 border-l-2 border-white/20">
            <a href="https://instagram.com/crisnardesdf" target="_blank" rel="noreferrer" className="hover:text-accent transition-colors min-w-[40px] min-h-[40px] lg:min-w-[48px] lg:min-h-[48px] flex items-center justify-center">
              <Instagram className="w-4 h-4 lg:w-5 lg:h-5" />
            </a>
            <a href="https://facebook.com/CrisNardes" target="_blank" rel="noreferrer" className="hover:text-accent transition-colors min-w-[40px] min-h-[40px] lg:min-w-[48px] lg:min-h-[48px] flex items-center justify-center">
              <Facebook className="w-4 h-4 lg:w-5 lg:h-5" />
            </a>
            <a href="https://wa.me/5561991979910" target="_blank" rel="noreferrer" className="bg-secondary text-white px-3 md:px-4 lg:px-5 py-2 min-h-[40px] lg:min-h-[48px] font-sans font-bold uppercase tracking-widest text-xs lg:text-sm flex items-center gap-1.5 lg:gap-2 transition-all transform -skew-x-6 hover:bg-secondary/80 hover:scale-105">
              <FaWhatsapp className="w-4 h-4 lg:w-5 lg:h-5 skew-x-6" />
              <span className="skew-x-6">WhatsApp</span>
            </a>
          </div>
        </nav>

        {/* Mobile Nav Toggle — only on < md */}
        <button 
          className="md:hidden text-white hover:text-accent min-w-[44px] min-h-[44px] flex items-center justify-end transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
        >
          {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {/* Mobile Nav Drawer — only on < md */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-primary border-b-[6px] border-accent overflow-hidden"
          >
            <div className="px-4 py-6 flex flex-col gap-6">
               <a href={`${homePath}#sobre`} onClick={closeMenu} className="font-sans font-bold uppercase tracking-widest text-base text-white hover:text-accent transition-colors block py-2">Sobre</a>
               <a href={`${homePath}#bandeiras`} onClick={closeMenu} className="font-sans font-bold uppercase tracking-widest text-base text-white hover:text-accent transition-colors block py-2">Bandeiras</a>
               <a href={`${homePath}propostas`} onClick={closeMenu} className="font-sans font-bold uppercase tracking-widest text-base text-white hover:text-accent transition-colors block py-2">Propostas</a>
               <a href={`${homePath}#noticias`} onClick={closeMenu} className="font-sans font-bold uppercase tracking-widest text-base text-white hover:text-accent transition-colors block py-2">Notícias</a>
               <a href={`${homePath}figurinhas`} onClick={closeMenu} className="font-sans font-bold uppercase tracking-widest text-base text-white hover:text-accent transition-colors block border-b border-white/10 py-2 pb-6">Figurinhas</a>
              
              <div className="flex items-center gap-6 pt-2">
                <a href="https://instagram.com/crisnardesdf" target="_blank" rel="noreferrer" className="text-white hover:text-accent transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center bg-white/5 rounded-full">
                  <Instagram className="w-6 h-6" />
                </a>
                <a href="https://facebook.com/CrisNardes" target="_blank" rel="noreferrer" className="text-white hover:text-accent transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center bg-white/5 rounded-full">
                  <Facebook className="w-6 h-6" />
                </a>
              </div>
              
              <a href="https://wa.me/5561991979910" target="_blank" rel="noreferrer" className="bg-secondary text-white w-full py-3 min-h-[44px] font-sans font-bold uppercase tracking-widest text-base flex items-center justify-center gap-3 transition-all transform -skew-x-6 mt-4 hover:bg-secondary/80">
                <FaWhatsapp className="w-6 h-6 skew-x-6" />
                <span className="skew-x-6">Entrar no WhatsApp</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
