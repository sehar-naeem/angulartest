import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authenticationGuard: CanActivateFn = () => {
  const router = inject(Router);

  const token = localStorage.getItem('token');
  const expiry = localStorage.getItem('expiry');

  if (token && expiry) {
    const now = new Date().getTime();
    if (now < +expiry) {
      return true; 
    }
  }
  localStorage.removeItem('token');
  localStorage.removeItem('expiry');
  

  alert('Please login first!!!');
  router.navigate(['/login']);
  return false;



  
};
