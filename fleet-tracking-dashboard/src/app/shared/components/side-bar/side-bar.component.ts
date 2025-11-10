
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarService } from '../../services/sidebar.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './side-bar.component.html',
  styleUrls: ['./side-bar.component.scss']
})
export class SideBarComponent {
  active = signal('Dashboard');
  nav = signal([
    { icon: 'dashboard', label: 'Dashboard', path: '/' },
    { icon: 'tag', label: 'Tags', path: '/tags' },
    { icon: 'box', label: 'Asore', path: '/asore' },
    { icon: 'chart', label: 'Analytics', path: '/analytics' },
    { icon: 'settings', label: 'Settings', path: '/settings' }
  ] as any[]);

  constructor(public sidebar: SidebarService) {}

  setActive(label: string) { this.active.set(label); }
}
