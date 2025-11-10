import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
// import { FleetService } from '../../core/services/fleet.service';
// import { SimulationService } from '../../core/services/simulation.service';

@Component({
  selector: 'app-map',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './map.component.html',
  styleUrls: ['./map.component.scss']
})
export class MapComponent {
  fleet: any; // FleetService;
  constructor() {}

  // expose vehicles as array for template
  vehicles() {
    return this.fleet.getVehiclesArray();
  }
}
