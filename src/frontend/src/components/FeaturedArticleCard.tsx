import { ArrowRight, Clock } from "lucide-react";
import { motion } from "motion/react";
import type { RenderedArticle } from "../backend.d";
import { formatDate, getArticleImage } from "../lib/articleUtils";

interface FeaturedArticleCardProps {
  article: RenderedArticle;
  onReadArticle: (id: bigint) => void;
}

export default function FeaturedArticleCard({
  article,
  onReadArticle,
}: FeaturedArticleCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-card rounded-xl shadow-featured overflow-hidden flex flex-col md:flex-row mb-8"
    >
      <div className="md:w-[45%] h-56 md:h-auto shrink-0 overflow-hidden">
        <img
          src={getArticleImage(article.id, 800, 500)}
          alt={article.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1 p-6 md:p-8 flex flex-col justify-between">
        <div>
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4"
            style={{
              background: "oklch(var(--pill-bg))",
              color: "oklch(var(--pill-text))",
            }}
          >
            {article.category}
          </span>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground leading-tight mb-3">
            {article.title}
          </h1>
          <p className="text-muted-foreground text-sm leading-relaxed mb-4">
            {article.excerpt}
          </p>
        </div>
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="font-medium text-foreground">
              {article.author}
            </span>
            <span>·</span>
            <span>{formatDate(article.publishedAt)}</span>
            <span>·</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {Number(article.readTime)} min read
            </span>
          </div>
          <button
            type="button"
            data-ocid="featured.primary_button"
            onClick={() => onReadArticle(article.id)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white transition-opacity hover:opacity-90"
            style={{ background: "#1B3B54" }}
          >
            Read Full Article <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
