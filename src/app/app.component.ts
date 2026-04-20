import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet,RouterLink],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'bank';
    userName = 'User';
  userInitial = 'U';

  navItems = [
    { label: 'Dashboard', route: '/home' },
    { label: 'Apply Loan', route: '/register' },
    { label: 'Applications', route: '/application' },
    { label: 'EMI Calculator', route: '/list' }
  ];

  logout() {
    console.log('Logging out...');
    // add real logic later (auth service, token clear, etc.)
  }
}
