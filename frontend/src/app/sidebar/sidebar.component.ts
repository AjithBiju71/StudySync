import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.css']
})
export class SidebarComponent {
  collapsed = false;

  constructor(private router: Router) {}

  toggle() {
    this.collapsed = !this.collapsed;
  }

  logout(event: Event) {
    event.preventDefault();
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
}
