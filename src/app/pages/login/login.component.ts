import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})


export class LoginComponent {
  model = { email: '', password: '' };
  constructor(private router: Router) {}

  onSubmit() {
    console.log('Login submit', this.model);
    window.alert(this.model.email);
    this.router.navigate(['/app']); // o '/app/dashboard'
    // aquí llamas tu API
  }

  goToForgot() {
    this.router.navigate(['/forgot']);
  }
}

