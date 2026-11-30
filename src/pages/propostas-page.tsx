import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  FileText,
  HeartHandshake,
  ShieldCheck,
  Sprout,
  Stethoscope,
  UsersRound,
  Eye,
  EyeOff,
  Filter,
  Briefcase,
  Building2,
  BookOpen,
  MousePointerClick,
  Map,
  type LucideIcon,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { proposalAxes, type Proposal } from "@/data/proposals";

type AxisVisual = {
  icon: LucideIcon;
  label: string;
};

const axisVisuals: Record<string, AxisVisual> = {
  "combate-corrupcao": { icon: ShieldCheck, label: "Transparência e controle" },
  familia: { icon: HeartHandshake, label: "Cuidado e proteção" },
  saude: { icon: Stethoscope, label: "Atendimento com prazo" },
  educacao: { icon: BookOpen, label: "Escola e formação" },
  "trabalho-comercio": { icon: Briefcase, label: "Emprego e negócios" },
  "campo-agricultura": { icon: Sprout, label: "Desenvolvimento rural" },
  "governo-simples": { icon: MousePointerClick, label: "Desburocratização e serviços" },
  "comunidades-cultura": { icon: UsersRound, label: "Parcerias e identidade" },
  "sao-sebastiao": { icon: Building2, label: "Obras e serviços" },
  ceilandia: { icon: Building2, label: "Obras e serviços" },
  tabatinga: { icon: Building2, label: "Obras e serviços" },
  estrutural: { icon: Building2, label: "Obras e serviços" },
  "jardim-botanico": { icon: Map, label: "Mobilidade e travessia" },
  "entorno-ride": { icon: Map, label: "Integração regional" },
};

const totalProposals = proposalAxes.reduce((acc, axis) => acc + axis.proposals.length, 0);
const totalAxes = proposalAxes.length;

const proposalsDescription =
  `Conheça as ${totalProposals} propostas de Cris Nardes distribuídas em ${totalAxes} eixos de atuação para transformar o Distrito Federal.`;

function ProposalsMeta() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Propostas para o Distrito Federal | Cris Nardes";

    const metadata = [
      { selector: 'meta[name="description"]', attribute: "name", value: "description", content: proposalsDescription },
      { selector: 'meta[property="og:title"]', attribute: "property", value: "og:title", content: "Propostas para o Distrito Federal | Cris Nardes" },
      { selector: 'meta[property="og:description"]', attribute: "property", value: "og:description", content: proposalsDescription },
      { selector: 'meta[property="og:type"]', attribute: "property", value: "og:type", content: "website" },
      { selector: 'meta[property="og:url"]', attribute: "property", value: "og:url", content: window.location.href },
    ];

    const managedMetadata = metadata.map(({ selector, attribute, value, content }) => {
      const existing = document.head.querySelector<HTMLMetaElement>(selector);
      const meta = existing || document.createElement("meta");
      const previousContent = existing?.getAttribute("content");
      meta.setAttribute(attribute, value);
      meta.setAttribute("content", content);
      if (!existing) document.head.appendChild(meta);
      return { meta, wasCreated: !existing, previousContent };
    });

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
    };
  }, []);

  return null;
}

function ProposalCard({ proposal, forceExpand }: { proposal: Proposal; forceExpand: boolean }) {
  const [isOpenLocal, setIsOpenLocal] = useState(false);

  useEffect(() => {
    if (!forceExpand) {
      setIsOpenLocal(false);
    }
  }, [forceExpand]);
  
  const isOpen = forceExpand || isOpenLocal;

  return (
    <div 
      className={`group flex flex-col overflow-hidden border-2 transition-all duration-300 ${
        isOpen 
          ? "border-primary bg-white shadow-[6px_6px_0px_0px_rgba(252,255,0,1)]" 
          : "border-primary/20 bg-white shadow-[4px_4px_0px_0px_rgba(0,93,228,0.1)] hover:border-primary/50 hover:shadow-[4px_4px_0px_0px_rgba(0,93,228,0.25)]"
      }`}
    >
      <button
        onClick={() => setIsOpenLocal(!isOpenLocal)}
        className="flex w-full cursor-pointer items-start sm:items-center gap-4 p-5 sm:p-6 text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/60"
        aria-expanded={isOpen}
      >
        <span 
          className={`flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center font-serif text-xl sm:text-2xl font-black transition-colors ${
            isOpen ? "bg-primary text-accent" : "bg-accent text-primary"
          }`}
        >
          {String(proposal.number).padStart(2, "0")}
        </span>
        
        <h3 className="flex-1 font-serif text-lg sm:text-xl md:text-2xl uppercase leading-tight text-primary mt-1 sm:mt-0">
          {proposal.title}
        </h3>
        
        <div 
          className={`shrink-0 flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
            isOpen ? "bg-primary/10 text-primary" : "bg-slate-100 text-slate-500 group-hover:bg-primary/5 group-hover:text-primary"
          }`}
        >
          <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3, ease: "easeInOut" }}>
            <ChevronDown className="h-5 w-5" />
          </motion.div>
        </div>
      </button>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="border-t-2 border-primary/10 bg-slate-50/50 px-5 sm:px-6 pb-7 pt-6">
              <div className="space-y-5">
                {proposal.paragraphs.map((paragraph, paragraphIndex) => (
                  <p
                    key={paragraphIndex}
                    className="font-sans text-base md:text-lg font-medium leading-relaxed text-slate-700"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function PropostasPage() {
  const [activeAxis, setActiveAxis] = useState("todos");
  const [expandAll, setExpandAll] = useState(false);

  const visibleAxes = useMemo(() => {
    return activeAxis === "todos"
      ? proposalAxes
      : proposalAxes.filter((axis) => axis.id === activeAxis);
  }, [activeAxis]);

  return (
    <div className="min-h-screen w-full bg-slate-50 text-foreground">
      <ProposalsMeta />
      <Navbar />
      
      <main className="pt-16 sm:pt-20">
        <section className="relative overflow-hidden bg-primary px-4 py-16 text-white sm:px-6 sm:py-24 lg:py-32 clip-diagonal">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.15]"
            style={{
              backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
          <div className="pointer-events-none absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-secondary/40 blur-[100px]" />
          <div className="pointer-events-none absolute -left-32 -bottom-32 h-[400px] w-[400px] rounded-full bg-accent/20 blur-[80px]" />
          
          <div className="container relative z-10 mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-5xl"
            >
              <div className="mb-6 inline-flex items-center gap-2 bg-accent px-4 py-2 font-sans text-xs sm:text-sm font-black uppercase tracking-[0.16em] text-primary shadow-[4px_4px_0px_0px_rgba(26,147,111,0.5)] transform -skew-x-6">
                <FileText className="h-4 w-4 sm:h-5 sm:w-5 skew-x-6" />
                <span className="skew-x-6">Plano de Mandato</span>
              </div>
              
              <h1 className="font-serif text-5xl uppercase leading-[0.9] tracking-tight text-white sm:text-6xl lg:text-7xl xl:text-[6.5rem]">
                Propostas para <br className="hidden sm:block" />
                <span className="text-accent">transformar o DF</span>
              </h1>
              
              <p className="mt-8 max-w-2xl font-sans text-lg font-medium leading-relaxed text-blue-100 sm:text-2xl">
                Projetos possíveis, transparentes e construídos com coragem. Conheça os compromissos que vão mudar a vida de quem vive no Distrito Federal.
              </p>
              
              <div className="mt-10 flex flex-wrap gap-4">
                <div className="flex items-center gap-4 border-2 border-white/20 bg-primary-foreground/10 px-6 py-4 backdrop-blur-md transform -skew-x-6">
                  <strong className="block font-serif text-4xl sm:text-5xl leading-none text-accent skew-x-6">{totalProposals}</strong>
                  <div className="skew-x-6">
                    <span className="block font-sans text-sm font-bold uppercase tracking-widest text-white">Propostas</span>
                    <span className="block font-sans text-xs font-medium text-blue-200">detalhadas</span>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 border-2 border-white/20 bg-primary-foreground/10 px-6 py-4 backdrop-blur-md transform -skew-x-6">
                  <strong className="block font-serif text-4xl sm:text-5xl leading-none text-accent skew-x-6">{totalAxes}</strong>
                  <div className="skew-x-6">
                    <span className="block font-sans text-sm font-bold uppercase tracking-widest text-white">Eixos</span>
                    <span className="block font-sans text-xs font-medium text-blue-200">de atuação</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-12">
          {/* Sticky Filter Bar */}
          <div className="sticky top-16 sm:top-20 z-40 -mx-4 px-4 py-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 bg-slate-50/95 backdrop-blur-lg border-b-2 border-primary/10 mb-8 sm:mb-12 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.1)] transition-all">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-3 shrink-0">
                <Filter className="h-5 w-5 text-primary hidden sm:block" />
                <span className="font-sans text-xs font-black uppercase tracking-[0.18em] text-secondary">
                  Explore por tema:
                </span>
              </div>
              
              <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0 [&::-webkit-scrollbar]:hidden w-full md:w-auto">
                <AxisFilter
                  label="Todos os eixos"
                  active={activeAxis === "todos"}
                  onClick={() => {
                    setActiveAxis("todos");
                    const listEl = document.getElementById("propostas-list");
                    if (listEl) {
                      window.scrollTo({ top: listEl.offsetTop - 140, behavior: 'smooth' });
                    }
                  }}
                />
                {proposalAxes.map((axis) => (
                  <AxisFilter
                    key={axis.id}
                    label={axis.title}
                    active={activeAxis === axis.id}
                    onClick={() => {
                      setActiveAxis(axis.id);
                      const listEl = document.getElementById("propostas-list");
                      if (listEl) {
                        window.scrollTo({ top: listEl.offsetTop - 140, behavior: 'smooth' });
                      }
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Proposals List */}
          <div id="propostas-list" className="pb-20 sm:pb-28">
            <div className="mb-8 flex justify-end">
              <button
                onClick={() => setExpandAll(!expandAll)}
                className="group flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary hover:text-secondary transition-colors"
              >
                {expandAll ? (
                  <>
                    <EyeOff className="h-5 w-5 group-hover:scale-110 transition-transform" />
                    <span>Recolher todos</span>
                  </>
                ) : (
                  <>
                    <Eye className="h-5 w-5 group-hover:scale-110 transition-transform" />
                    <span>Ler todos os detalhes</span>
                  </>
                )}
              </button>
            </div>

            <div className="space-y-16 sm:space-y-24">
              {visibleAxes.map((axis, axisIndex) => {
                const visual = axisVisuals[axis.id];
                const AxisIcon = visual?.icon || FileText;

                return (
                  <motion.section
                    key={axis.id}
                    id={axis.id}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: axisIndex * 0.1 }}
                    className="scroll-mt-40"
                  >
                    <div className="mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-end gap-5 border-b-4 border-primary/10 pb-6">
                      <div className="flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 items-center justify-center bg-secondary text-white shadow-[6px_6px_0px_0px_rgba(252,255,0,1)] transform -skew-x-6">
                        <AxisIcon className="h-8 w-8 sm:h-10 sm:w-10 skew-x-6" />
                      </div>
                      <div className="flex-1">
                        <span className="inline-block font-sans text-xs font-black uppercase tracking-[0.2em] text-secondary mb-2">
                          Eixo {axis.number} · {visual?.label || 'Eixo de atuação'}
                        </span>
                        <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl uppercase leading-none text-primary">
                          {axis.title}
                        </h2>
                      </div>
                      <div className="hidden lg:block text-right">
                        <div className="font-sans text-sm font-bold text-slate-400 uppercase tracking-widest">
                          {axis.proposals.length} {axis.proposals.length === 1 ? 'proposta' : 'propostas'}
                        </div>
                      </div>
                    </div>

                    <div className="grid gap-5 lg:gap-6">
                      {axis.proposals.map((proposal) => (
                        <ProposalCard 
                          key={proposal.number} 
                          proposal={proposal} 
                          forceExpand={expandAll} 
                        />
                      ))}
                    </div>
                  </motion.section>
                );
              })}
              
              {visibleAxes.length === 0 && (
                <div className="py-20 text-center">
                  <p className="text-xl text-slate-500 font-medium">Nenhum eixo encontrado.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function AxisFilter({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`shrink-0 cursor-pointer border-2 px-5 py-3 font-sans text-xs font-black uppercase tracking-wider transition-all sm:text-sm transform -skew-x-6 ${
        active
          ? "border-primary bg-primary text-white shadow-[4px_4px_0px_0px_rgba(252,255,0,1)]"
          : "border-primary/20 bg-white text-primary hover:border-primary hover:bg-primary/5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_0px_rgba(0,93,228,0.1)]"
      }`}
    >
      <span className="block skew-x-6 whitespace-nowrap">{label}</span>
    </button>
  );
}
