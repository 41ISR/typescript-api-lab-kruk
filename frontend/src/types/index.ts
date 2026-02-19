export interface Book {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
  isbn?: string[];
  number_of_pages_median?: number;
  ratings_average?: number;
  ratings_count?: number;
  subject?: string[];
}

export interface SearchResponse {
  numFound: number;
  start: number;
  docs: Book[];
}

export interface BookDetails {
  key: string;
  title: string;
  description?: string | { value: string };
  covers?: number[];
  authors?: Array<{ author: { key: string } }>;
  subjects?: string[];
  first_publish_date?: string;
  number_of_pages?: number;
}

export interface AuthorInfo {
  name: string;
  bio?: string | { value: string };
  birth_date?: string;
  photos?: number[];
}
