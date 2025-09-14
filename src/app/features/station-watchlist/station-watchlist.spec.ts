import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StationWatchlist } from './station-watchlist';

describe('StationWatchlist', () => {
  let component: StationWatchlist;
  let fixture: ComponentFixture<StationWatchlist>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StationWatchlist],
    }).compileComponents();

    fixture = TestBed.createComponent(StationWatchlist);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
