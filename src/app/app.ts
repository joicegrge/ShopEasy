import { Component, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { User } from './core/models/auth.model';
import { AuthService } from './core/services/auth.service';
import { GlobalErrorService } from './core/services/global-error.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private readonly authService = inject(AuthService);
  readonly globalErrorService = inject(GlobalErrorService);
  private readonly router = inject(Router);
  readonly currentUser = signal<User | null>(null);
  readonly showUserHeader = signal(false);

  constructor() {
    this.authService.currentUser$.subscribe((user) => this.currentUser.set(user));
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        this.showUserHeader.set(event.urlAfterRedirects === '/products');
        if (
          event.urlAfterRedirects === '/products' &&
          this.authService.getAccessToken() &&
          !this.currentUser()
        ) {
          this.authService.getCurrentUser().subscribe({ error: () => this.currentUser.set(null) });
        }
      });
  }

  logout(): void {
    this.authService.logout();
    void this.router.navigate(['/login']);
  }
}
