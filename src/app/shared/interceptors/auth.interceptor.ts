import { inject } from '@angular/core';
import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { AuthService } from '../services/auth.service';
import { catchError, switchMap, throwError, retry, timer } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = localStorage.getItem('authToken');

  let modifiedReq = req.clone({
    setHeaders: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    }
  });

  return next(modifiedReq).pipe(
    // retry up to 3 times for non-401 errors
    retry({
      count: 3,
      delay: (error, retryCount) => {
        if (error instanceof HttpErrorResponse && error.status === 401) {
          // don't retry 401 → let catchError handle refresh
          throw error;
        }
        // retry after 1s * attempt number (exponential backoff)
        return timer(retryCount * 1000);
      }
    }),

    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        // Token expired → try refresh
        return authService.refreshToken().pipe(
          switchMap(() => {
            const newToken = localStorage.getItem('authToken');
            const retryReq = req.clone({
              setHeaders: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${newToken}`
              }
            });
            return next(retryReq); // retry original request
          }),
          catchError(refreshErr => {
            // If refresh also fails → logout
            localStorage.clear();
            return throwError(() => refreshErr);
          })
        );
      }
      return throwError(() => error);
    })
  );
};
