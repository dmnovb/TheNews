import { create } from "zustand";
import { getArticles, type FeedParams } from "../lib/api";
import type { Article } from "../lib/types";

interface ArticlesState {
  articles: Article[];
  loading: boolean;
  error: string | null;
  selectedArticleId: string | null;
  fetchArticles: (params?: FeedParams) => Promise<void>;
  selectArticle: (id: string | null) => void;
}

export const useArticlesStore = create<ArticlesState>((set) => ({
  articles: [],
  loading: false,
  error: null,
  selectedArticleId: null,

  fetchArticles: async (params) => {
    set({ loading: true, error: null });
    try {
      const articles = await getArticles(params);
      set({ articles, loading: false });
    } catch {
      set({ error: "Failed to load articles", loading: false });
    }
  },

  selectArticle: (id) => set({ selectedArticleId: id }),
}));
