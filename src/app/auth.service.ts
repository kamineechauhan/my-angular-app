import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // 🔥 BASE URL only
  private API = 'http://localhost:8081';

  constructor(private http: HttpClient) {}

  // login API
  login(data: any) {
    return this.http.post(`${this.API}/login`, data);
  }

  // example future APIs 👇
  getUsers() {
    return this.http.get(`${this.API}/users`);
  }

  getProducts() {
    return this.http.get(`${this.API}/products`);
  }

  saveToken(token: string) {
    localStorage.setItem('token', token);
  }

  getToken() {
    return localStorage.getItem('token');
  }

  logout() {
    localStorage.clear();
  }
}
