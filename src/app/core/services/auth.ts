import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthResponse, LoginRequest } from '../models/auth.model';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private apiUrl = 'https://localhost:7044/api/auth'; // 7044 API port

  constructor (private http: HttpClient) {}

  login(request: LoginRequest){
    return this.http.post<AuthResponse>(
      `${this.apiUrl}/login`,
      request
    );
  }

  saveTokens(res: AuthResponse){
    localStorage.setItem('accessToken',res.accessToken);
    localStorage.setItem('refreshToken', res.refreshToken);
  }
}
