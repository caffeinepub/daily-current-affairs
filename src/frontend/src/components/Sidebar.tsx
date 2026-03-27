import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Star, TrendingUp } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { RenderedArticle } from "../backend.d";
import { formatDate, getArticleImage } from "../lib/articleUtils";

interface SidebarProps {
  articles: RenderedArticle[];
  onReadArticle: (id: bigint) => void;
}

export default function Sidebar({ articles, onReadArticle }: SidebarProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const trending = [...articles]
    .sort((a, b) => Number(b.viewCount) - Number(a.viewCount))
    .slice(0, 5);

  const editorsPicks =
    articles.filter((a) => a.featured).slice(0, 3).length >= 3
      ? articles.filter((a) => a.featured).slice(0, 3)
      : articles.slice(0, 3);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setSubscribed(true);
    setEmail("");
    toast.success("You're subscribed! Check your inbox.");
  };

  return (
    <aside className="flex flex-col gap-6">
      {/* Trending Now */}
      <div className="bg-card rounded-xl shadow-card p-5">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-4 h-4 text-accent" />
          <h2 className="font-bold text-base text-foreground">Trending Now</h2>
        </div>
        {trending.length === 0 ? (
          <p
            className="text-muted-foreground text-sm"
            data-ocid="trending.empty_state"
          >
            No trending articles yet.
          </p>
        ) : (
          <ol className="space-y-3" data-ocid="trending.list">
            {trending.map((article, i) => (
              <li
                key={article.id.toString()}
                data-ocid={`trending.item.${i + 1}`}
              >
                <button
                  type="button"
                  className="flex gap-3 items-start cursor-pointer group w-full text-left"
                  onClick={() => onReadArticle(article.id)}
                >
                  <span
                    className="text-2xl font-black leading-none mt-0.5 w-6 shrink-0 text-center"
                    style={{
                      color:
                        i === 0 ? "#2F6FDB" : "oklch(var(--muted-foreground))",
                    }}
                  >
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground leading-tight group-hover:text-accent transition-colors line-clamp-2">
                      {article.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {Number(article.viewCount).toLocaleString()} views
                    </p>
                  </div>
                </button>
              </li>
            ))}
          </ol>
        )}
      </div>

      {/* Editor's Picks */}
      <div className="bg-card rounded-xl shadow-card p-5">
        <div className="flex items-center gap-2 mb-4">
          <Star className="w-4 h-4 text-amber-500" />
          <h2 className="font-bold text-base text-foreground">
            Editor's Picks
          </h2>
        </div>
        <div className="space-y-3">
          {editorsPicks.map((article, i) => (
            <button
              type="button"
              key={article.id.toString()}
              data-ocid={`editors.item.${i + 1}`}
              className="flex gap-3 items-start cursor-pointer group w-full text-left"
              onClick={() => onReadArticle(article.id)}
            >
              <img
                src={getArticleImage(article.id, 80, 60)}
                alt={article.title}
                className="w-16 h-12 rounded-md object-cover shrink-0"
              />
              <div>
                <p className="text-sm font-semibold text-foreground leading-tight group-hover:text-accent transition-colors line-clamp-2">
                  {article.title}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {formatDate(article.publishedAt)}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Newsletter */}
      <div
        className="rounded-xl p-5"
        style={{
          background: "linear-gradient(135deg, #0F2D44 0%, #1B3B54 100%)",
        }}
      >
        <div className="flex items-center gap-2 mb-2">
          <Mail className="w-4 h-4 text-white/80" />
          <h2 className="font-bold text-base text-white">Stay Updated</h2>
        </div>
        <p className="text-white/70 text-sm mb-4">
          Get the latest news delivered to your inbox every morning.
        </p>
        {subscribed ? (
          <p
            className="text-green-400 text-sm font-medium"
            data-ocid="newsletter.success_state"
          >
            ✓ You're subscribed!
          </p>
        ) : (
          <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
            <Input
              data-ocid="newsletter.input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="h-9 bg-white/10 border-white/20 text-white placeholder:text-white/40 text-sm"
            />
            <Button
              data-ocid="newsletter.submit_button"
              type="submit"
              className="h-9 text-sm font-semibold bg-white text-[#0F2D44] hover:bg-white/90"
            >
              Sign Up
            </Button>
          </form>
        )}
      </div>
    </aside>
  );
}
