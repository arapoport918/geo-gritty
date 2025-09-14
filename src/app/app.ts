import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StationWatchlist } from './features/station-watchlist/station-watchlist';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, StationWatchlist],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('geo-gritty');
}
