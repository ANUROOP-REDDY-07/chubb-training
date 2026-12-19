import { Component, signal } from '@angular/core';
import { RouterOutlet,RouterLink} from '@angular/router';
import {SearchBox} from './search-box/search-box'; 

@Component({
  imports: [RouterOutlet, RouterLink, SearchBox],
  selector: 'app-root',
  styleUrls: ['./app.css'],
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('retail-website');
}
