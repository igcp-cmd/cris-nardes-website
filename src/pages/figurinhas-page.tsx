import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FigurinhasCollection from "@/components/FigurinhasCollection";

export default function FigurinhasPage() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      <Navbar />
      <main className="pt-20 sm:pt-24">
        <div className="container mx-auto px-4 pt-5 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-sm font-sans text-sm font-bold text-primary transition-colors hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar para a campanha
          </Link>
        </div>
        <FigurinhasCollection />
      </main>
      <Footer />
    </div>
  );
}