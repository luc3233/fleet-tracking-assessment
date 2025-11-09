import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Trip } from '../../core/models/trip.model';

@Component({
  selector: 'app-trip-cards',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trip-cards.component.html',
  styleUrls: ['./trip-cards.component.scss']
})
export class TripCardsComponent {
  @Input() trips: Trip[] = [];
}