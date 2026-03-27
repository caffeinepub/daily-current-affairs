import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface RenderedArticle {
    id: bigint;
    title: string;
    featured: boolean;
    body: string;
    publishedAt: Time;
    author: string;
    readTime: bigint;
    imageUrl: string;
    viewCount: bigint;
    excerpt: string;
    category: string;
}
export type Time = bigint;
export interface RenderedInputArticle {
    title: string;
    featured: boolean;
    body: string;
    author: string;
    readTime: bigint;
    imageUrl: string;
    excerpt: string;
    category: string;
}
export interface backendInterface {
    addArticle(input: RenderedInputArticle): Promise<bigint>;
    deleteArticle(id: bigint): Promise<void>;
    getArticle(id: bigint): Promise<RenderedArticle>;
    getFeaturedArticle(): Promise<RenderedArticle | null>;
    listAllArticles(): Promise<Array<RenderedArticle>>;
    listArticlesByCategory(category: string): Promise<Array<RenderedArticle>>;
    updateArticle(id: bigint, input: RenderedInputArticle): Promise<void>;
}
