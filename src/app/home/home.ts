import { Component } from '@angular/core';
import { Results } from "../results/results";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Results, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
