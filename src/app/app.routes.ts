import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Results } from './results/results';
import { About } from './about/about';
import { Details } from './details/details';

export const routes: Routes = [
  { path: '', component: Home, pathMatch: 'full' }, // had to add pathMatch to prevent the router from matching this route with every other route
  { path: 'results', component: Results },
  { path: 'about', component: About },
  { path: 'details/:imdbID', component: Details } // add a route for the details page with a parameter for the imdbID
];
