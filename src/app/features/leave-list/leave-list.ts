import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { Leave } from '../../services/leave';

@Component({
  selector: 'app-leave-list',
  imports: [CommonModule],
  templateUrl: './leave-list.html',
  styleUrl: './leave-list.css',
})
export class LeaveList {
  private leaveservice=inject(Leave);
  leave=signal<any[]>([]);
  ngOnInit(){
    this.leaveservice.getleaves().subscribe((data)=>{
      this.leave.set(data);
    })
  }


}
