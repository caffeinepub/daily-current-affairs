import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Calendar, Clock, Eye, Share2 } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { useGetArticle } from "../hooks/useQueries";
import {
  SAMPLE_ARTICLES,
  formatDate,
  getArticleImage,
} from "../lib/articleUtils";

interface ArticlePageProps {
  articleId: bigint;
  onBack: () => void;
}

export default function ArticlePage({ articleId, onBack }: ArticlePageProps) {
  const { data: fetchedArticle, isLoading } = useGetArticle(articleId);
  const article =
    fetchedArticle ?? SAMPLE_ARTICLES.find((a) => a.id === articleId) ?? null;

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      toast.success("Link copied to clipboard!");
    });
  };

  return (
    <main className="max-w-[1200px] mx-auto px-4 py-8">
      <Button
        data-ocid="article.secondary_button"
        variant="ghost"
        onClick={onBack}
        className="mb-6 text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to News
      </Button>

      {isLoading ? (
        <div data-ocid="article.loading_state" className="max-w-3xl mx-auto">
          <Skeleton className="h-8 w-24 mb-4" />
          <Skeleton className="h-10 w-full mb-2" />
          <Skeleton className="h-10 w-4/5 mb-6" />
          <Skeleton className="h-64 w-full rounded-xl mb-6" />
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-4 w-full" />
            ))}
          </div>
        </div>
      ) : article ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-3xl mx-auto"
        >
          <div className="flex items-center justify-between mb-4">
            <span
              className="inline-block px-3 py-1 rounded-full text-sm font-semibold"
              style={{
                background: "oklch(var(--pill-bg))",
                color: "oklch(var(--pill-text))",
              }}
            >
              {article.category}
            </span>
            <Button
              data-ocid="article.secondary_button"
              variant="outline"
              size="sm"
              onClick={handleShare}
              className="text-xs"
            >
              <Share2 className="w-3 h-3 mr-1" /> Share
            </Button>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground leading-tight mb-4">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6 pb-6 border-b border-border">
            <span className="font-semibold text-foreground">
              {article.author}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {formatDate(article.publishedAt)}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {Number(article.readTime)} min read
            </span>
            <span className="flex items-center gap-1">
              <Eye className="w-4 h-4" />
              {Number(article.viewCount).toLocaleString()} views
            </span>
          </div>

          <div className="rounded-xl overflow-hidden mb-8">
            <img
              src={getArticleImage(article.id, 800, 450)}
              alt={article.title}
              className="w-full h-72 md:h-96 object-cover"
            />
          </div>

          <div className="prose prose-slate max-w-none">
            {article.body.split("\n\n").map((para) => (
              <p
                key={para.slice(0, 32)}
                className="text-[15px] leading-relaxed text-foreground mb-4 last:mb-0"
              >
                {para}
              </p>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-border">
            <Button
              data-ocid="article.primary_button"
              onClick={onBack}
              className="bg-primary text-primary-foreground"
            >
              <ArrowLeft className="w-4 h-4 mr-2" /> Browse More Articles
            </Button>
          </div>
        </motion.div>
      ) : (
        <div className="text-center py-20" data-ocid="article.error_state">
          <p className="text-muted-foreground text-lg">Article not found.</p>
          <Button
            data-ocid="article.secondary_button"
            variant="outline"
            onClick={onBack}
            className="mt-4"
          >
            Go Back
          </Button>
        </div>
      )}
    </main>
  );
}
