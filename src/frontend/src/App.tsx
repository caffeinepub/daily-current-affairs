import { Toaster } from "@/components/ui/sonner";
import { useState } from "react";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import ArticlePage from "./pages/ArticlePage";
import HomePage from "./pages/HomePage";

type View = { type: "home" } | { type: "article"; id: bigint };

export default function App() {
  const [view, setView] = useState<View>({ type: "home" });
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const handleReadArticle = (id: bigint) => {
    setView({ type: "article", id });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBack = () => setView({ type: "home" });

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    if (view.type !== "home") setView({ type: "home" });
    setSearchQuery("");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SiteHeader
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
        onSearch={(q) => {
          setSearchQuery(q);
          setView({ type: "home" });
        }}
        onLogoClick={handleBack}
      />
      <div className="flex-1">
        {view.type === "home" ? (
          <HomePage
            activeCategory={activeCategory}
            onCategoryChange={handleCategoryChange}
            onReadArticle={handleReadArticle}
            searchQuery={searchQuery}
          />
        ) : (
          <ArticlePage articleId={view.id} onBack={handleBack} />
        )}
      </div>
      <SiteFooter />
      <Toaster />
    </div>
  );
}
