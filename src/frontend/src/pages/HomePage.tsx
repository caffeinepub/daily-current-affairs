import { Skeleton } from "@/components/ui/skeleton";
import { useMemo, useState } from "react";
import type { RenderedArticle } from "../backend.d";
import ArticleCard from "../components/ArticleCard";
import CategoryPills from "../components/CategoryPills";
import FeaturedArticleCard from "../components/FeaturedArticleCard";
import Sidebar from "../components/Sidebar";
import { useGetFeaturedArticle, useListAllArticles } from "../hooks/useQueries";
import { SAMPLE_ARTICLES } from "../lib/articleUtils";

interface HomePageProps {
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
  onReadArticle: (id: bigint) => void;
  searchQuery: string;
}

export default function HomePage({
  activeCategory,
  onCategoryChange,
  onReadArticle,
  searchQuery,
}: HomePageProps) {
  const { data: allArticles, isLoading: articlesLoading } =
    useListAllArticles();
  const { data: featuredArticle, isLoading: featuredLoading } =
    useGetFeaturedArticle();

  const articles: RenderedArticle[] =
    allArticles && allArticles.length > 0 ? allArticles : SAMPLE_ARTICLES;
  const featured: RenderedArticle | null =
    featuredArticle ?? articles.find((a) => a.featured) ?? articles[0] ?? null;

  const filteredArticles = useMemo(() => {
    let list =
      activeCategory === "All"
        ? articles
        : articles.filter((a) => a.category === activeCategory);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q),
      );
    }
    // Exclude featured from grid
    if (featured) {
      list = list.filter((a) => a.id !== featured.id);
    }
    return list;
  }, [articles, activeCategory, searchQuery, featured]);

  const isLoading = articlesLoading || featuredLoading;

  return (
    <main className="max-w-[1200px] mx-auto px-4 py-8">
      {/* Featured */}
      {isLoading ? (
        <div
          className="bg-card rounded-xl shadow-featured overflow-hidden flex flex-col md:flex-row mb-8 h-72"
          data-ocid="featured.loading_state"
        >
          <Skeleton className="md:w-[45%] h-full" />
          <div className="flex-1 p-8 flex flex-col gap-3">
            <Skeleton className="h-5 w-24" />
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-4/5" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        </div>
      ) : featured ? (
        <FeaturedArticleCard article={featured} onReadArticle={onReadArticle} />
      ) : null}

      {/* Category pills */}
      <CategoryPills
        articles={articles}
        activeCategory={activeCategory}
        onCategoryChange={onCategoryChange}
      />

      {/* 2-column layout */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Article grid */}
        <section className="flex-1 min-w-0">
          {isLoading ? (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 gap-5"
              data-ocid="articles.loading_state"
            >
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="bg-card rounded-xl shadow-card overflow-hidden"
                >
                  <Skeleton className="h-44 w-full" />
                  <div className="p-4 flex flex-col gap-2">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-5 w-full" />
                    <Skeleton className="h-4 w-4/5" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredArticles.length === 0 ? (
            <div className="text-center py-16" data-ocid="articles.empty_state">
              <p className="text-muted-foreground text-lg">
                No articles found.
              </p>
              <p className="text-muted-foreground text-sm mt-1">
                Try a different category or search term.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {filteredArticles.map((article, i) => (
                <ArticleCard
                  key={article.id.toString()}
                  article={article}
                  index={i}
                  onReadArticle={onReadArticle}
                />
              ))}
            </div>
          )}
        </section>

        {/* Sidebar */}
        <div className="lg:w-80 shrink-0">
          <Sidebar articles={articles} onReadArticle={onReadArticle} />
        </div>
      </div>
    </main>
  );
}
