import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { GlobalErrorService } from '../services/global-error.service';

export const errorInterceptor: HttpInterceptorFn = (request, next) => {
  const authService = inject(AuthService);
  const globalErrorService = inject(GlobalErrorService);
  const router = inject(Router);

  return next(request).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        authService.logout();
        if (router.url !== '/login') {
          void router.navigate(['/login']);
        }
      } else if (error.status === 0 || (error.status >= 500 && error.status < 600)) {
        globalErrorService.showServerProblem();
      }

      return throwError(() => error);
    })
  );
};
