import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SessionService {

  setSession(data: any) {

    // ✅ token safe
    if (data?.token) {
      localStorage.setItem('token', data.token);
    }

    // ✅ user safe (optional)
    if (data?.user) {
      localStorage.setItem('user_id', data.user.id || '');
      localStorage.setItem('name', data.user.name || '');
      localStorage.setItem('role', data.user.type || '');
    }
  }

  getToken() {
    return localStorage.getItem('token');
  }

  getUserName() {
    return localStorage.getItem('name');
  }

  getUserId() {
    return localStorage.getItem('user_id');
  }

  getUserType() {
    return localStorage.getItem('role');
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  clearSession() {
    localStorage.clear();
  }
}
