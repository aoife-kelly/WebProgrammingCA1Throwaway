import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { MovieapiService } from '../services/movieapi-service'; // import the MovieapiService to access movie details

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details {
  route = inject(ActivatedRoute); // inject the ActivatedRoute to access route parameters
  movieService = inject(MovieapiService); // inject the MovieapiService to access movie details
  
  movie: any = null; // initialize movie property to hold the details of the selected movie
  ngOnInit(){
    const id = this.route.snapshot.paramMap.get('imdbID'); // get the imdbID from the route parameters
    if (id) {
    this.movieService.getMovie(id).subscribe(data => {
      console.log(`Movie API response: ${data}`);

      if (data.Response === "False") {
        this.movie = null;
        return;
      }

      this.movie = data; // assign the movie details to the movie property
    });
    }
  }
}