import { Instagram, Facebook, ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
const logo = `${import.meta.env.BASE_URL}hero/logo-principal.webp`;

export default function Footer() {
  return (
    <footer className="bg-primary pt-10 sm:pt-12 lg:pt-16 pb-6 sm:pb-8 relative overflow-hidden text-white">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMSI+PHBhdGggZD0iTTM2IDM0djZoNnYtNmgtNnptMCAwdjZoNnYtNmgtNnoiLz48L2c+PC9nPjwvc3ZnPg==')] z-0 pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row gap-7 sm:gap-9 lg:gap-12 items-center md:items-start mb-8 sm:mb-10">
          
          {/* Movement CTA */}
          <div className="w-full md:w-3/5 text-center md:text-left">
            <div className="inline-block bg-accent text-primary px-3 py-1 font-sans font-extrabold uppercase tracking-widest text-[10px] sm:text-xs mb-3 sm:mb-4 transform -skew-x-6">
              O futuro do DF
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl xl:text-6xl font-serif uppercase leading-[0.9] text-white mb-4 sm:mb-5">
              Vem com a gente<br />
              transformar o <span className="text-accent underline decoration-2 sm:decoration-4 underline-offset-4 decoration-secondary">DF!</span>
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-blue-100 font-sans font-medium mb-5 sm:mb-6 max-w-xl mx-auto md:mx-0 leading-relaxed">
              A política muda quando a gente se envolve. Compartilhe, apoie e faça parte da mudança que Brasília precisa.
            </p>
            <a 
              href="https://wa.me/5561991979910" 
              target="_blank" 
              rel="noreferrer"
              className="group inline-flex items-center justify-center gap-2 bg-secondary text-white px-5 sm:px-7 py-3 sm:py-4 min-h-12 sm:min-h-[52px] rounded-none font-sans font-black text-xs sm:text-sm lg:text-base uppercase tracking-wide transform -skew-x-6 hover:-translate-y-1 transition-transform shadow-[3px_3px_0px_0px_rgba(252,255,0,1)] w-full sm:w-auto"
            >
              <FaWhatsapp className="w-5 h-5 shrink-0 skew-x-6 group-hover:scale-110 transition-transform" />
              <span className="skew-x-6">Entrar no Grupo</span>
              <ArrowRight className="w-4 h-4 shrink-0 skew-x-6 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Socials Box */}
          <div className="w-full md:w-2/5 bg-white text-primary p-4 sm:p-5 lg:p-6 rounded-none shadow-[4px_4px_0px_0px_rgba(252,255,0,1)] relative overflow-hidden md:transform md:rotate-2">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-secondary/10 rounded-full blur-2xl" />
            
            <h3 className="text-lg sm:text-xl lg:text-2xl font-serif uppercase font-bold mb-4 sm:mb-5 border-b-4 border-accent pb-1.5 sm:pb-2 inline-block">Espalhe a ideia</h3>
            
            <div className="space-y-3 sm:space-y-4">
              <a 
                href="https://instagram.com/crisnardesdf" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-3 group"
              >
                <div className="w-10 sm:w-11 h-10 sm:h-11 shrink-0 bg-primary text-white flex items-center justify-center transform -skew-x-6 group-hover:bg-accent group-hover:text-primary transition-colors min-w-[40px] min-h-[40px]">
                  <Instagram className="w-5 h-5 skew-x-6" />
                </div>
                <div>
                  <div className="font-sans font-black uppercase text-sm sm:text-base">Instagram</div>
                  <div className="text-xs sm:text-sm text-slate-500 font-medium font-sans">@CrisNardesDF</div>
                </div>
              </a>

              <a 
                href="https://facebook.com/CrisNardes" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-3 group"
              >
                <div className="w-10 sm:w-11 h-10 sm:h-11 shrink-0 bg-primary text-white flex items-center justify-center transform -skew-x-6 group-hover:bg-accent group-hover:text-primary transition-colors min-w-[40px] min-h-[40px]">
                  <Facebook className="w-5 h-5 skew-x-6" />
                </div>
                <div>
                  <div className="font-sans font-black uppercase text-sm sm:text-base">Facebook</div>
                  <div className="text-xs sm:text-sm text-slate-500 font-medium font-sans">@CrisNardes</div>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t-2 border-white/20 pt-5 sm:pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 text-center sm:text-left">
          <div className="flex items-center">
            <img
              src={logo}
              alt="Cris Nardes"
              className="h-11 sm:h-13 w-auto mix-blend-screen"
              loading="lazy"
            />
          </div>
          <div className="text-blue-200 text-[11px] sm:text-xs font-sans font-medium max-w-sm leading-relaxed">
            CNPJ: 68.454.946/0001-61 <br />
            Partido Republicanos <br />
            Candidata a Deputada Distrital no Distrito Federal
          </div>
        </div>
      </div>
    </footer>
  );
}
