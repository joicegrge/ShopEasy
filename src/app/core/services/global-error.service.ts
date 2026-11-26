import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class GlobalErrorService {
  readonly message = signal('');

  showServerProblem(): void {
    this.message.set('Server problem, try again');
  }
}
