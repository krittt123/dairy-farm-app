import { Component, OnInit } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected menuItems = [
    { id: 'lipovka', label: 'Lipovka Farm', route: '/lipovka' },
    { id: 'mzhf', label: 'MZhF Farm', route: '/mzhf' },
    { id: 'help', label: 'Help', route: '/help' }
  ];
  activeRoute = '/lipovka';

  constructor(private router: Router) {
    this.activeRoute = '/lipovka';
  }

  navigate(route: string): void {
    this.router.navigate([route]);
  }
}
