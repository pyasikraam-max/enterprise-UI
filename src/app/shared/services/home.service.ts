import { Injectable } from '@angular/core';
import { environment } from '../../../environment/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HomeService {
  private apiUrl = environment.apiUrl; // adjust to your backend

  constructor(private http: HttpClient) {}

  getHomePageDetails(companyId:number): Observable<any> {
    return this.http.get(`${this.apiUrl}/homedetails/${companyId}`);
  }
}
