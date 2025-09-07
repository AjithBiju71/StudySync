import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,              // <-- missing in your code
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrls: ['./app.css']       // <-- should be styleUrls (plural)
})
export class App {
  protected readonly title = signal('frontend');
}
