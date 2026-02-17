import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.css'],
})
export class LayoutComponent {
  year = new Date().getFullYear();
  menuOpen = false;

  constructor(private router: Router) {}

  toggleMenu(event: MouseEvent) {
    event.stopPropagation();
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }

  @HostListener('document:click')
  handleOutsideClick() {
    this.menuOpen = false;
  }

  goToProfile() {
    this.router.navigate(['/app/profile']);
  }

  goToChangePassword() {
    this.router.navigate(['/app/change-password']);
  }

  logout() {
    this.router.navigate(['/login']);
  }
}

