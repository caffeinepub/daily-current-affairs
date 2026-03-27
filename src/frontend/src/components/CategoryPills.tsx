import type { RenderedArticle } from "../backend.d";

const CATEGORIES = [
  "All",
  "Politics",
  "Sports",
  "Science",
  "Tech",
  "World",
  "Analysis",
];

interface CategoryPillsProps {
  articles: RenderedArticle[];
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
}

export default function CategoryPills({
  articles,
  activeCategory,
  onCategoryChange,
}: CategoryPillsProps) {
  const getCategoryCount = (cat: string) => {
    if (cat === "All") return articles.length;
    return articles.filter((a) => a.category === cat).length;
  };

  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {CATEGORIES.map((cat) => {
        const count = getCategoryCount(cat);
        const isActive = activeCategory === cat;
        return (
          <button
            type="button"
            key={cat}
            data-ocid="category.tab"
            onClick={() => onCategoryChange(cat)}
            className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              isActive ? "text-white" : "hover:opacity-80"
            }`}
            style={{
              background: isActive ? "#0F2D44" : "oklch(var(--pill-bg))",
              color: isActive ? "white" : "#0F2D44",
            }}
          >
            {cat}
            <span
              className={`text-xs px-1.5 py-0.5 rounded-full font-semibold ${
                isActive ? "bg-white/20 text-white" : "bg-white text-[#0F2D44]"
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
