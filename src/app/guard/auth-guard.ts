import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/authservice';


export const authGuard: CanActivateFn = () => {
  
  const service=inject(AuthService);
  const router=inject(Router)
  if(service.isloggedIn()){
   
    return true;
  }else{
    alert('please log in to access this page')
    router.navigate(['/login'])
  }
  return false
};