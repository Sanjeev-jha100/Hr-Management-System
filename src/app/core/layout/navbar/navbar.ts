import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/authservice';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  router=inject(Router)
  authservice=inject(AuthService)
  isloggedIn=signal<boolean>(localStorage.getItem('username')!==null);
  handleauth(){
    if(this.isloggedIn()){
      localStorage.removeItem('username');
      alert('you have been logged out');
      this.router.navigate(['/']);
    }else{
      this.router.navigate(['/employees']);
    }
    
    
}}
