import { useQuery } from "@tanstack/react-query";
import type { RenderedArticle } from "../backend.d";
import { useActor } from "./useActor";

export function useListAllArticles() {
  const { actor, isFetching } = useActor();
  return useQuery<RenderedArticle[]>({
    queryKey: ["articles"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAllArticles();
    },
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}

export function useGetFeaturedArticle() {
  const { actor, isFetching } = useActor();
  return useQuery<RenderedArticle | null>({
    queryKey: ["featured"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getFeaturedArticle();
    },
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}

export function useGetArticle(id: bigint | null) {
  const { actor, isFetching } = useActor();
  return useQuery<RenderedArticle | null>({
    queryKey: ["article", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getArticle(id);
    },
    enabled: !!actor && !isFetching && id !== null,
    staleTime: 30_000,
  });
}

export function useListByCategory(category: string) {
  const { actor, isFetching } = useActor();
  return useQuery<RenderedArticle[]>({
    queryKey: ["articles", "category", category],
    queryFn: async () => {
      if (!actor) return [];
      if (category === "All") return actor.listAllArticles();
      return actor.listArticlesByCategory(category);
    },
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}
