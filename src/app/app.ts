import { ApplicationConfig, Component, signal } from '@angular/core';
import { provideRouter, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Search } from "./search/search";
import { FormsModule } from '@angular/forms';
import { HashLocationStrategy, LocationStrategy } from '@angular/common';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
providers: [provideRouter(routes),{ provide: LocationStrategy, useClass: HashLocationStrategy }]
};
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule, 
    CommonModule, 
    Search, 
    FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('movie-finder');
}
