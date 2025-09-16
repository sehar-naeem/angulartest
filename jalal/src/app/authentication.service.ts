import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'https://lms.growpak.store:9090/api/auth/loginWithPin';
  private logoutTimer: any;

  constructor(private http: HttpClient, private router: Router) {}

  // API login call
  login(phone: string, password: string): Observable<any> {
    return this.http.post(this.apiUrl, { phone_no: phone, pin: password });
  }
  private geturl='https://lms.growpak.store:9090/api/farm/getFarmsByUserId';
get(): Observable<any>
{
 return this.http.get(this.geturl)
}
  startSession(expiry: number) {
    const timeout = expiry - Date.now();

    if (this.logoutTimer) clearTimeout(this.logoutTimer);

    this.logoutTimer = setTimeout(() => {
      alert("⚠️ Your session has expired. Please log in again.");
      this.logout();
    }, timeout);
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('expiry');
    clearTimeout(this.logoutTimer);
    this.router.navigate(['/login']);
  }
}
