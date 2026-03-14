import { Component, inject, Output, output } from '@angular/core';
import { MovieapiService } from '../services/movieapi-service'; // import the MovieapiService to access movie details
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-search',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './search.html',
  styleUrl: './search.css',
})

export class Search {
  title: string = ''; // variable to hold the movie title input by user
  movieService = inject(MovieapiService); // inject the MovieapiService to access movie details

  searchMovie() {
    this.movieService.getMovies(this.title); // call the getMovie method of the MovieapiService with the title input by user
  }
}

