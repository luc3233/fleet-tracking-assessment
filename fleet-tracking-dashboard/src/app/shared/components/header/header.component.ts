
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
// import { SimulationServiceImpl as SimulationService } from '../../../core/services/simulation.service.impl';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  userName = 'Pavan';
  userInitials = 'PK';

  // // playback controls could be wired later
  // playing = signal(false);
  // sim: any;

  constructor() {}

  // async togglePlay() {
  //   // flip UI state
  //   const next = !this.playing();
  //   this.playing.set(next);

  //   if (next) {
  //     // ensure events are loaded, then start
  //     try {
  //       await this.sim.loadAll();
  //     } catch (e) {
  //       // loading failed; fall back to pausing
  //       console.error('Failed to load simulation data', e);
  //       this.playing.set(false);
  //       return;
  //     }
  //     this.sim.start();
  //   } else {
  //     this.sim.pause();
  //   }
  // }

  // setSpeed(mult: any) {
  //   const n = Number(mult) || 1;
  //   this.sim.setSpeed(n);
  // }
  togglePlay() {}

  setSpeed(mult: any) {
    const n = Number(mult) || 1;
    console.log('Set speed to', n);
  }
}
