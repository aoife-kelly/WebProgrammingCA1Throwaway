export interface SearchResult {
  Title: string;
  Year: string;
  imdbID: string;
  Poster: string;
}

export interface SearchResponse {
  Search: SearchResult[];
  totalResults: string;
  Response: string;
  Error?: string;
}
