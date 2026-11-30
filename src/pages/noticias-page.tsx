import { Link, useSearch } from "wouter";
import { ArrowLeft, Newspaper, Play, Search, X } from "lucide-react";
import EditorialHeader from "@/components/EditorialHeader";
import Footer from "@/components/Footer";
import {
  news,
  VideoCard,
  FeaturedArticleCard,
  CompactArticleCard,
  ArticleCard,
} from "@/components/Noticias";

export default function NoticiasPage() {
  const searchString = useSearch();
  const searchParams = new URLSearchParams(searchString);
  const query = searchParams.get("busca") || "";

  const filteredNews = news.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.source.toLowerCase().includes(query.toLowerCase())
  );

  const articles = filteredNews.filter((item) => item.type === "article");
  const videos = filteredNews.filter((item) => item.type === "video");

  return (
    <div className="flex min-h-screen w-full flex-col bg-white selection:bg-primary/20 selection:text-slate-900">
      <EditorialHeader />
      <main className="flex-1 pb-20 pt-8">
        <div className="mx-auto max-w-[1100px] px-4 sm:px-6">

          {/* Header */}
          {query ? (
             <div className="mb-10 border-b border-slate-200 pb-8">
               <h1 className="font-sans text-2xl font-bold text-slate-900 sm:text-3xl">
                 Resultados para: "{query}"
               </h1>
               <p className="mt-2 font-sans text-slate-600">
                 {filteredNews.length} resultado{filteredNews.length !== 1 ? "s" : ""} encontrado{filteredNews.length !== 1 ? "s" : ""}.
               </p>
               <Link href="/noticias" className="mt-4 flex w-fit items-center gap-2 rounded-full bg-slate-100 px-4 py-2 font-sans text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-200">
                 <X className="h-4 w-4" /> Limpar busca
               </Link>
             </div>
          ) : (
            <div className="mb-10 border-b border-slate-200 pb-8">
              <h1 className="font-sans text-[32px] font-bold leading-tight tracking-tight text-slate-900 sm:text-[40px]">
                Últimas Notícias
              </h1>
              <p className="mt-3 max-w-2xl font-sans text-base text-slate-600 sm:text-lg">
                Cobertura completa da imprensa sobre o trabalho e as propostas de Cris Nardes para o Distrito Federal.
              </p>
            </div>
          )}

          {filteredNews.length === 0 ? (
            <div className="py-20 text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-slate-50">
                <Search className="h-8 w-8 text-slate-300" />
              </div>
              <h2 className="mt-6 font-sans text-xl font-bold text-slate-700">Nenhuma notícia encontrada</h2>
              <p className="mt-2 font-sans text-slate-500">Tente buscar por outros termos ou verifique a ortografia.</p>
              <Link href="/noticias" className="mt-6 inline-flex h-10 items-center justify-center rounded bg-primary px-6 font-sans text-sm font-bold text-white transition-colors hover:bg-primary/90">
                Ver todas as notícias
              </Link>
            </div>
          ) : (
            <>
              {/* Videos */}
              {videos.length > 0 && (
                <section className="mb-14">
                  <div className="mb-6 flex items-center gap-3">
                    <Play className="h-4 w-4 fill-primary text-primary" />
                    <span className="font-sans text-[13px] font-bold uppercase tracking-widest text-primary">Vídeos</span>
                    <div className="h-px flex-1 bg-slate-200" />
                  </div>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                    {videos.map((item, i) => (
                      <VideoCard key={item.url} item={item} index={i} />
                    ))}
                  </div>
                </section>
              )}

              {/* Articles */}
              {articles.length > 0 && (
                <section>
                  <div className="mb-6 flex items-center gap-3">
                    <Newspaper className="h-4 w-4 text-primary" />
                    <span className="font-sans text-[13px] font-bold uppercase tracking-widest text-primary">Notícias</span>
                    <div className="h-px flex-1 bg-slate-200" />
                  </div>

                  {!query && articles.length >= 2 ? (
                    <>
                      {/* Newspaper block only shown when not searching and have enough articles */}
                      <div className="mb-6 grid grid-cols-1 gap-0 border border-slate-200 bg-white lg:grid-cols-2">
                        <div className="flex flex-col border-b border-slate-200 lg:border-b-0 lg:border-r">
                          {articles[0] && <FeaturedArticleCard item={articles[0]} />}
                          {articles[1] && (
                            <div className="border-t border-slate-200 px-5">
                              <CompactArticleCard item={articles[1]} index={0} />
                            </div>
                          )}
                        </div>
                        <div className="divide-y divide-slate-200 px-5">
                          {articles.slice(2, 6).map((item, i) => (
                            <CompactArticleCard key={item.url} item={item} index={i} />
                          ))}
                        </div>
                      </div>

                      {/* All remaining articles */}
                      {articles.slice(6).length > 0 && (
                        <div className="grid grid-cols-1 gap-0 divide-y divide-slate-200 border border-slate-200 bg-white sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-3">
                          {articles.slice(6).map((item, i) => (
                            <div key={item.url} className="px-5">
                              <ArticleCard item={item} index={i} />
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="grid grid-cols-1 gap-0 divide-y divide-slate-200 border border-slate-200 bg-white sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-3">
                      {articles.map((item, i) => (
                        <div key={item.url} className="px-5">
                          <ArticleCard item={item} index={i} />
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              )}
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
