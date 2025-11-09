import { Component, Input } from '@angular/core';
import { TripCardsComponent } from '../trip-cards/trip-cards.component';
// import { Trip } from '../../core/models/trip.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [TripCardsComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  trip = {
    id: 'trip123',
    name: 'Morning Delivery',
    driver: { id: 'driver1', name: 'John Doe', phone: '555-1234' },
    vehicle: { id: 'vehicle1', plate: 'XYZ-987', type: 'Truck' },
    eventsCount: 42,
    startTime: '2024-06-01T08:00:00Z',
    endTime: '2024-06-01T12:00:00Z',
    status: 'completed' as const
  };
};
