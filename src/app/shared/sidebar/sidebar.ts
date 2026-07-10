import { Component, inject } from '@angular/core';
import { MatListModule } from '@angular/material/list';
import { MatSidenavModule } from '@angular/material/sidenav';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

interface MenuItem {
  label: string;
  route: string;
  icon: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [MatListModule, MatSidenavModule, RouterLink, RouterLinkActive, MatIconModule],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.css'],
})
export class SidebarComponent {
  private router: Router = inject(Router);

  menuItems: MenuItem[] = [
    { label: 'Lipovka Farm', route: '/lipovka', icon: 'farm_built' },
    { label: 'MZhF Farm', route: '/mzhf', icon: 'agriculture' },
    { label: 'Help', route: '/help', icon: 'help' },
  ];

  currentRoute: string = '/lipovka';

  constructor() {
    this.currentRoute = this.router.url || '/lipovka';
  }

  navigate(route: string): void {
    this.router.navigate([route]);
  }
}