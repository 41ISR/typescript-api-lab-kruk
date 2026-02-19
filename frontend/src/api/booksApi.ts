import { apiClient } from "./apiClient";
import type { SearchResponse, BookDetails, AuthorInfo } from "../types";

export const booksApi = {
  searchBooks: async (query: string, page: number = 1, limit: number = 12): Promise<SearchResponse> => {
    return apiClient.get<SearchResponse>("/search.json", {
      q: query,
      page: page.toString(),
      limit: limit.toString(),
    });
  },

  getBookDetails: async (workId: string): Promise<BookDetails> => {
    return apiClient.get<BookDetails>(`/works/${workId}.json`);
  },

  getAuthorInfo: async (authorId: string): Promise<AuthorInfo> => {
    const cleanAuthorId = authorId.startsWith('/') ? authorId.slice(1) : authorId;
    return apiClient.get<AuthorInfo>(`/${cleanAuthorId}.json`);
  },
};
