import { Calendar, Clock } from "lucide-react";
import { motion } from "motion/react";
import type { RenderedArticle } from "../backend.d";
import { formatDate, getArticleImage } from "../lib/articleUtils";

interface ArticleCardProps {
  article: RenderedArticle;
  index: number;
  onReadArticle: (id: bigint) => void;
}

export default function ArticleCard({
  article,
  index,
  onReadArticle,
}: ArticleCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
      className="bg-card rounded-xl shadow-card overflow-hidden cursor-pointer group hover:shadow-featured transition-shadow"
      onClick={() => onReadArticle(article.id)}
      data-ocid={`articles.item.${index + 1}`}
    >
      <div className="h-44 overflow-hidden">
        <img
          src={getArticleImage(article.id, 400, 260)}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-4">
        <span
          className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold mb-2"
          style={{
            background: "oklch(var(--pill-bg))",
            color: "oklch(var(--pill-text))",
          }}
        >
          {article.category}
        </span>
        <h3 className="text-base font-semibold text-foreground leading-snug mb-2 group-hover:text-accent transition-colors line-clamp-2">
          {article.title}
        </h3>
        <p className="text-xs text-muted-foreground leading-relaxed mb-3 line-clamp-2">
          {article.excerpt}
        </p>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {formatDate(article.publishedAt)}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {Number(article.readTime)} min
          </span>
        </div>
      </div>
    </motion.article>
  );
}
