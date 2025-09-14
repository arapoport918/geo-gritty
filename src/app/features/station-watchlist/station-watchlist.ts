import { Component, computed, signal, ChangeDetectionStrategy } from '@angular/core';
import { PATCO_STATIONS } from './constants';
import { Station } from './station.model';

@Component({
  selector: 'app-station-watchlist',
  imports: [],
  templateUrl: './station-watchlist.html',
  styleUrl: './station-watchlist.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StationWatchlist {
  favouritedStations = computed(() => this.stations().filter((s) => s.isFavourited));
  stationData = PATCO_STATIONS;
  stations = signal<Station[]>(this.stationData);

  toggleFavourite(stationName: string) {
    this.stations.update((stations) =>
      stations.map((s) => (s.name === stationName ? { ...s, isFavourited: !s.isFavourited } : s)),
    );
  }
}
