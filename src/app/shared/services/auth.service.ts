import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environment/environment.prod';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = environment.apiUrl; // adjust to your backend

  constructor(private http: HttpClient) {}

  refreshToken(): Observable<any> {
    const refresh = localStorage.getItem('refreshToken');
    return this.http.post(`${this.apiUrl}/refresh-token`, { refreshToken: refresh }).pipe(
      tap((res: any) => {
        localStorage.setItem('authToken', res.accessToken);
        localStorage.setItem('refreshToken', res.refreshToken);
      })
    );
  }

  getProducts(companyId:number): Observable<any> {
    return this.http.get(`${this.apiUrl}/products/${companyId}`);
  }

  signOut(): void {}
}
