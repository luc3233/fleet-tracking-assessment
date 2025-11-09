import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TripCardsComponent } from './trip-cards.component';

describe('TripCardsComponent', () => {
  let component: TripCardsComponent;
  let fixture: ComponentFixture<TripCardsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TripCardsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TripCardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
