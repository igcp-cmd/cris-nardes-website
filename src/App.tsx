import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import NoticiasPage from "@/pages/noticias-page";
import MoroArticlePage from "@/pages/moro-article-page";
import ArticlePage from "@/pages/article-page";
import FigurinhasPage from "@/pages/figurinhas-page";
import PropostasPage from "@/pages/propostas-page";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StickerPromo from "@/components/StickerPromo";
import Bio from "@/components/Bio";
import Historia from "@/components/Historia";
import Coragem from "@/components/Coragem";
import Achievements from "@/components/Achievements";
import Platform from "@/components/Platform";
import Vaquinha from "@/components/Vaquinha";
import Noticias from "@/components/Noticias";
import Footer from "@/components/Footer";

const queryClient = new QueryClient();

function Home() {
  return (
    <div className="min-h-screen w-full flex flex-col bg-background selection:bg-accent selection:text-foreground">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Noticias />
        <Coragem />
        <StickerPromo />
        {/* <Bio /> */}
        <Historia />
        {/* <Achievements /> */}
        <Platform />
        <Vaquinha />
      </main>
      <Footer />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/noticias" component={NoticiasPage} />
      <Route path="/noticias/moro-da-selo-de-aprovacao-a-lava-jato-de-cris-nardes-no-df" component={MoroArticlePage} />
      <Route path="/noticias/:slug" component={ArticlePage} />
      <Route path="/figurinhas" component={FigurinhasPage} />
      <Route path="/propostas" component={PropostasPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
