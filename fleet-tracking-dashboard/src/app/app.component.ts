import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { MapComponent } from './dashboard/map/map.component';
import { HeaderComponent } from './shared/components/header/header.component';
import { SideBarComponent } from './shared/components/side-bar/side-bar.component';

interface NavigationItem {
  icon: string;
  label: string;
  path: string;
}

interface StatsCard {
  title: string;
  subtitle: string;
  value: string | number;
  unit: string;
  highlight?: 'red' | 'blue' | 'teal' | 'yellow';
  tasks?: Array<{ label: string; completed: boolean }>;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HttpClientModule, MapComponent, HeaderComponent, SideBarComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  userName = 'Vedant';
  userInitials = 'VP';
  activeNav = signal('Dashboard');
  
  navigationItems = signal<NavigationItem[]>([
    { icon: 'dashboard', label: 'Dashboard', path: '/' },
    { icon: 'tag', label: 'Tags', path: '/tags' },
    { icon: 'box', label: 'Asore', path: '/asore' },
    { icon: 'chart', label: 'Analytics', path: '/analytics' },
    { icon: 'settings', label: 'Settings', path: '/settings' }
  ]);

  statsCards = signal<StatsCard[]>([
    {
      title: 'Online Storing Long Acid',
      subtitle: 'Galabagehyr born',
      value: 76,
      unit: '%',
      highlight: 'red',
      tasks: [
        { label: 'Spontane Chordl', completed: true },
        { label: 'Charn bholles', completed: false }
      ]
    },
    {
      title: 'Untold Torm Delivery',
      subtitle: 'Saltlbent tam',
      value: 88,
      unit: '%',
      highlight: 'blue',
      tasks: [
        { label: 'Sleptbact Ward', completed: true },
        { label: 'Local Bhones', completed: false }
      ]
    },
    {
      title: 'Septbord Tetchord Teame',
      subtitle: 'Salladooper rulare',
      value: 92,
      unit: '%',
      highlight: 'teal',
      tasks: [
        { label: 'Sporn Ward', completed: true },
        { label: 'Charer Bhore', completed: false }
      ]
    },
    {
      title: 'Septhod Expecies',
      subtitle: 'Sallaboy r hatem',
      value: 64,
      unit: '%',
      highlight: 'yellow',
      tasks: [
        { label: 'Moniter Tramslines', completed: true },
        { label: 'Lidct ahsotes', completed: false }
      ]
    }
  ]);

  setActiveNav(label: string) {
    this.activeNav.set(label);
  }
}