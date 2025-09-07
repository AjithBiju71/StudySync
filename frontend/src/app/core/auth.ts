import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private baseUrl = 'http://127.0.0.1:5000/api';

  constructor(private http: HttpClient) {}

  login(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/auth/login`, data);
  }

  getProfile(): Observable<any> {
    return this.http.get(`${this.baseUrl}/users/profile`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    });
  }

  getUserTopics(): Observable<any> {
    return this.http.get(`${this.baseUrl}/users/topic`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    });
  }

  getAllTopics(): Observable<any> {
    return this.http.get(`${this.baseUrl}/topics`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    });
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }
}

