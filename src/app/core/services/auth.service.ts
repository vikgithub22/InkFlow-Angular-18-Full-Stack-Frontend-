import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from './api.service';
import { AuthResponse } from '../../shared/models/user.model';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private tokenKey = 'inkflow_token';

  constructor(private api: ApiService, private router: Router) {}

  register(data: any) {
    return this.api.post<AuthResponse>('auth/register', data).pipe(
      tap(res => this.setSession(res))
    );
  }

  login(data: any) {
    return this.api.post<AuthResponse>('auth/login', data).pipe(
      tap(res => this.setSession(res))
    );
  }

  private setSession(res: AuthResponse) {
    localStorage.setItem(this.tokenKey, res.token);
    localStorage.setItem('inkflow_user', JSON.stringify(res));
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  logout() {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem('inkflow_user');
    this.router.navigate(['/login']);
  }
}