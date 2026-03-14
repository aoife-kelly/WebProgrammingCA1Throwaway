import { HttpClient } from '@angular/common/http';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { take } from 'rxjs/operators';
import { MovieDetails } from '../models/moviedetails.interface';
import { SearchResponse, SearchResult } from '../models/searchresults.interface';

@Injectable({
  providedIn: 'root'
})

export class MovieapiService {
  
  public searchResults = signal<SearchResult[] | null>(null);
  public movie = signal<MovieDetails | null>(null); // signal to hold the movie details, initialized to null
  public currentPage = signal(1);
  public totalResults = signal(0);
  public lastSearchTitle = signal<string | null>(null); // signal to hold the last search title, initialized to null
  public pageSize = 6;

  public maxPages = computed(() => 
    Math.ceil(this.totalResults() / this.pageSize)); // computed property to calculate the maximum number of pages based on total results and page size

  nextPage() {
    if (this.currentPage() < this.maxPages()) {
      this.currentPage.set(this.currentPage() + 1); // increment the current page signal by 1
    }
  }

  previousPage() {
    if (this.currentPage() > 1) {
      this.currentPage.set(this.currentPage() - 1); // decrement the current page signal by 1
    }
  }

  private _http=inject(HttpClient);
  private _baseUrl = "https://www.omdbapi.com/";
  private _apiKey = "3adf2edb";

constructor() {
  effect(() => {
    const title = this.lastSearchTitle();
    const page = this.currentPage();
    if (title) {
      this.getMovies(title);
    }
  });
}

  getMovies(title: string) {
    this.lastSearchTitle.set(title);
    const url = this._baseUrl + "?s=" + title + "&page=" + this.currentPage() + "&apikey=" + this._apiKey;

  this._http.get<SearchResponse>(url)
    .pipe(take(1))
    .subscribe(data => {
      if (data.Response === "True") {
        this.searchResults.set(data.Search);
      } else {
        this.searchResults.set(null);
      }
    });
}


  getMovie(id: string) {
  const url = this._baseUrl + "?i=" + id + "&apikey=" + this._apiKey;

  return this._http.get<MovieDetails>(url).pipe(take(1));
  }

}

