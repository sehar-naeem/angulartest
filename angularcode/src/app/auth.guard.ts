import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Session } from 'inspector';
import { LoginComponent } from './login/login.component';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const isLoggedIn = sessionStorage.getItem('isloggedin') === 'true';
let isloggedin=sessionStorage.getItem("isloggedin");
  if (isloggedin=="false") {
    alert('Please log in first');
    router.navigate(['login']);
  }

  return true;
};