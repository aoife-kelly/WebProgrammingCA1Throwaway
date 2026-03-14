import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MovieapiService } from '../services/movieapi-service';

@Component({
  selector: 'app-results',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './results.html',
  styleUrl: './results.css',
})
export class Results {
  movieService = inject(MovieapiService); // inject the MovieapiService to access movie details
  router = inject(Router); // inject the Router to navigate to the details page

  movies = this.movieService.searchResults; // get the search results from the MovieapiService

  goToDetails(imdbID: string) {
    this.router.navigate(['/details', imdbID]); // navigate to the details page with the imdbID as a parameter
  }
}
