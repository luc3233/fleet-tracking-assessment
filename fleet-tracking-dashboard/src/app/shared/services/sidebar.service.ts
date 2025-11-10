import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SidebarService {
  // signal that tracks whether sidebar is collapsed
  collapsed = signal(false);

  toggleCollapsed() { this.collapsed.update(v => !v); }
  setCollapsed(v: boolean) { this.collapsed.set(!!v); }
}
