import { motion } from "framer-motion";

export default function QuoteBanner() {
  return (
    <section className="bg-white relative overflow-hidden py-10 sm:py-16 lg:py-20 flex items-center justify-center border-y border-slate-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-7xl mx-auto flex flex-col items-center"
        >
          <blockquote className="relative z-10 w-full px-2 sm:px-0">
            <p
              className="font-serif text-primary leading-tight uppercase"
              style={{ fontSize: "max(24px, 5.5vw)", lineHeight: 1.1 }}
            >
              <span className="text-primary/40 font-serif select-none align-top" style={{ fontSize: "1.2em", lineHeight: 1 }}>"</span>A fila do hospital não é<br />
              <span className="inline-block mt-1 sm:mt-2">
                falta de dinheiro, é falta de{" "}
                <span className="text-primary bg-accent px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-sm shadow-[2px_2px_0px_0px_rgba(23,114,180,0.3)] sm:shadow-[4px_4px_0px_0px_rgba(23,114,180,0.3)]">gestão.</span><span className="text-primary/40 font-serif select-none align-top ml-1" style={{ fontSize: "1.2em", lineHeight: 1 }}>"</span>
              </span>
            </p>
            <footer className="mt-4 sm:mt-6 lg:mt-8 flex items-center justify-center gap-4">
              <div className="w-8 sm:w-12 h-1 bg-primary/20" />
              <cite className="not-italic text-primary text-sm sm:text-xl lg:text-2xl font-sans font-black uppercase tracking-widest">Cris Nardes</cite>
              <div className="w-8 sm:w-12 h-1 bg-primary/20" />
            </footer>
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
}
