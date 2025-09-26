import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environment/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = environment.apiUrl; // adjust to your backend

  constructor(private http: HttpClient) {}

  getProducts(companyId:number): Observable<any> {
    return this.http.get(`${this.apiUrl}/products/${companyId}`);
  }

  postProduct(companyId:number): Observable<any> {
    return this.http.get(`${this.apiUrl}/postProduct/${companyId}`);
  }

  postSubProduct(data:any): Observable<any> {
   return this.http.get(`${this.apiUrl}/postSubProduct`,data);
  }

  

}
