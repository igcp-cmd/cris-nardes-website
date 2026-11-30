import { motion } from "framer-motion";
import { CheckCircle2, Award, Landmark, Users } from "lucide-react";
import achievementImage from "@assets/conquistas.jpeg";

const milestones = [
  {
    icon: <Landmark className="w-7 h-7 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-primary" />,
    value: "400+",
    label: "Municípios alcançados",
  },
  {
    icon: <Award className="w-7 h-7 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-primary" />,
    value: "20+",
    label: "Obras sobre gestão pública",
  },
  {
    icon: <CheckCircle2 className="w-7 h-7 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-primary" />,
    value: "1º",
    label: "Lugar Prêmio ABRIG",
  },
  {
    icon: <Users className="w-7 h-7 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-primary" />,
    value: "100%",
    label: "Compromisso público",
  }
];

export default function Achievements() {
  return (
    <section className="py-12 sm:py-20 lg:py-24 bg-muted relative overflow-hidden">
      
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-full h-full bg-slate-900 pointer-events-none hidden md:block" style={{ clipPath: 'polygon(50% 0, 100% 0, 100% 100%, 20% 100%)' }} />
      <div className="absolute top-0 right-0 w-full h-full bg-slate-900 pointer-events-none md:hidden" style={{ clipPath: 'polygon(0 50%, 100% 30%, 100% 100%, 0 100%)' }} />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-5 relative mb-8 sm:mb-14 lg:mb-0 max-w-xl mx-auto lg:max-w-none lg:mx-0 w-full"
          >
            <div className="absolute -inset-2 sm:-inset-4 bg-accent transform -skew-y-3 z-0 shadow-lg" />
            <img 
              src={achievementImage} 
              alt="Cris Nardes - Resultados Reais" 
              className="relative z-10 object-cover w-full h-[280px] sm:h-[380px] md:h-[460px] shadow-xl filter contrast-125"
            />
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="static sm:absolute mt-4 sm:mt-0 -bottom-6 sm:-bottom-10 right-2 sm:-right-8 z-20 bg-primary text-white p-4 sm:p-5 lg:p-6 rounded-none shadow-[4px_4px_0px_0px_rgba(252,255,0,1)] sm:shadow-[8px_8px_0px_0px_rgba(252,255,0,1)] w-full sm:max-w-[280px] lg:max-w-[300px] mx-auto"
            >
              <div className="font-serif font-bold uppercase text-base sm:text-lg lg:text-xl xl:text-2xl mb-2 text-accent leading-none">Ex-Secretária de Governança</div>
              <p className="text-xs sm:text-sm font-sans font-medium text-slate-200">Levou socorro à Fercal, fortaleceu recursos para OSCs e combateu a violência infantil.</p>
            </motion.div>
          </motion.div>

          <div className="lg:col-span-7 lg:pl-8 mt-4 sm:mt-6 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="mb-8 sm:mb-10 lg:mb-12"
            >
              <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif text-white uppercase leading-[0.9] mb-4 sm:mb-6">
                <span className="text-accent block text-5xl sm:text-6xl lg:text-7xl xl:text-8xl mb-2">Resultados,</span>
                não apenas promessas.
              </h2>
              <p className="text-sm sm:text-base lg:text-lg xl:text-xl text-slate-300 font-sans font-medium max-w-2xl leading-relaxed">
                Cris Nardes não é uma teórica de gabinete. Ela é uma executora. Onde passou, deixou marcas de eficiência, rigor técnico e intolerância com a corrupção.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:gap-6">
              {milestones.map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="bg-white p-4 sm:p-5 lg:p-6 rounded-none border-l-4 sm:border-l-8 border-accent shadow-md group hover:-translate-y-1 transition-transform duration-300 flex flex-col gap-2 sm:gap-3"
                >
                  <div className="text-primary group-hover:scale-110 transition-transform shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-serif text-primary uppercase leading-none mb-1">{item.value}</div>
                    <div className="text-[10px] sm:text-xs lg:text-sm text-slate-600 font-sans font-bold uppercase tracking-wide leading-tight">{item.label}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
