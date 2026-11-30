import { motion } from "framer-motion";
import bioImage1 from "@assets/photo3.webp";
import bioImage2 from "@assets/photo5.webp";

export default function Bio() {
  return (
    <section id="sobre" className="py-12 sm:py-20 lg:py-24 bg-white relative overflow-hidden -mt-10 pt-24 sm:pt-32 pb-16 sm:pb-24 z-20">
      
      {/* Background diagonal */}
      <div className="absolute inset-0 z-0">
        <div className="w-full h-full bg-white" style={{ clipPath: 'polygon(0 4vw, 100% 0, 100% 100%, 0 100%)' }} />
      </div>
      
      {/* Right accent panel — desktop only */}
      <div className="absolute top-0 right-0 w-full lg:w-1/3 h-full bg-slate-50 z-0 hidden lg:block" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-16 items-center">

          {/* Text Content */}
          <div className="md:col-span-1 lg:col-span-6 xl:col-span-5 order-2 lg:order-1 relative space-y-5 sm:space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif text-primary uppercase leading-[0.9] mb-4 sm:mb-6">
                Quem é <br />
                <span className="text-accent drop-shadow-md">Cris Nardes</span>?
              </h2>
              <div className="w-20 sm:w-24 lg:w-32 h-2 sm:h-3 bg-accent mb-6 sm:mb-8" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="prose prose-base sm:prose-lg text-slate-800 font-sans space-y-4 sm:space-y-6"
            >
              <p className="text-base sm:text-lg lg:text-xl xl:text-2xl font-bold text-primary leading-snug">
                Gestora pública, jornalista, ex-Secretária de Estado de Governança do DF, presidente da Rede Governança Brasil e idealizadora do Pronagov. Cris Nardes tem atuação voltada à eficiência do Estado, combate à corrupção e transformação da governança em resultado real para a população.
              </p>

              <p className="text-sm sm:text-base lg:text-lg leading-relaxed">
                Filha do ministro Augusto Nardes, do TCU, relator das "pedaladas fiscais" que culminaram no impeachment de Dilma Rousseff, Cris herdou a coragem para enfrentar o sistema. Como Secretária no DF, foi exonerada após exigir transparência e denunciar corrupção — um preço que pagou com orgulho por não se curvar.
              </p>

              <div className="flex items-start gap-4 p-4 bg-slate-50 border-l-4 border-accent">
                <p className="text-sm sm:text-base lg:text-lg m-0 leading-relaxed italic text-slate-700">
                  <strong className="text-primary not-italic">Mãe atípica</strong> do Enrico (altas habilidades) e tia de sobrinhos autistas, Cris conhece na pele a luta das famílias que dependem de um Estado eficiente.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="bg-primary p-5 sm:p-6 lg:p-8 rounded-none shadow-[4px_4px_0px_0px_rgba(252,255,0,1)] sm:shadow-[8px_8px_0px_0px_rgba(252,255,0,1)] relative overflow-hidden mt-4 sm:mt-8"
            >
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-accent/20 rounded-full blur-2xl" />
              <div className="relative z-10">
                <p className="text-white text-sm sm:text-base lg:text-lg xl:text-xl font-bold font-sans leading-snug mb-4 sm:mb-6">
                  Metodologia aplicada em <span className="text-accent text-base sm:text-lg lg:text-xl xl:text-2xl">400+ municípios</span> brasileiros. Mais de 20 obras publicadas sobre gestão pública e eficiência. Idealizadora do Pronagov. Presidente da Rede Governança Brasil.
                </p>
                <div className="inline-block bg-white text-primary px-3 sm:px-4 py-2 font-black font-sans uppercase tracking-widest text-xs sm:text-sm transform -skew-x-6">
                  Gestão que já provou resultado
                </div>
              </div>
            </motion.div>
          </div>

          {/* Editorial Images */}
          <div className="md:col-span-1 lg:col-span-6 xl:col-span-7 order-1 lg:order-2 relative flex flex-col md:block h-auto md:h-full md:min-h-[420px] lg:min-h-[700px] gap-6 mt-8 md:mt-0">
            <motion.div
              initial={{ opacity: 0, x: 50, rotate: 0 }}
              whileInView={{ opacity: 1, x: 0, rotate: 2 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="md:absolute right-0 top-0 w-full md:w-3/4 h-auto md:h-[70%] z-20 shadow-xl md:shadow-2xl p-2 md:p-3 bg-white mx-auto overflow-hidden object-cover aspect-video md:aspect-auto"
            >
              <img
                src={bioImage1}
                alt="Cris Nardes Governança"
                className="w-full h-full object-cover object-top sm:object-center grayscale hover:grayscale-0 transition-all duration-500"
                loading="lazy"
                decoding="async"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: -50, rotate: 0 }}
              whileInView={{ opacity: 1, x: 0, rotate: -3 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              className="hidden sm:block md:absolute left-0 bottom-0 w-full md:w-2/3 h-56 md:h-[60%] z-10 shadow-lg md:shadow-xl p-2 bg-white mt-4 md:mt-0 mx-auto"
            >
              <img
                src={bioImage2}
                alt="Cris Nardes"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute bottom-2 md:bottom-4 left-2 md:left-4 bg-accent text-primary px-3 sm:px-4 py-1 font-serif text-base sm:text-xl uppercase font-bold shadow-md">
                A Força da Mulher
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
