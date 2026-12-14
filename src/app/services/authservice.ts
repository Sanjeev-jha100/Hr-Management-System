import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';



@Injectable({ providedIn: 'root' })

export class AuthService {
  
  isloggedIn():boolean{
    const username=localStorage.getItem('username');
    return !!username;
    

  }
  
  
}
