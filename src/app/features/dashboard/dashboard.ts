import { Component,inject,signal } from '@angular/core';
import { Employee } from '../../services/employee';
import { Leave } from '../../services/leave';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  private empservice=inject(Employee);
  private leave=inject(Leave);

  totalEmployees=signal<number>(0);
  totalLeaves=signal<number>(0);

  activechart=signal<'employee' |'leave' |null>(null);
  ngOnInit(){
    this.empservice.getEmployees().subscribe((data)=>{
      this.totalEmployees.set(data.length);
    })
    this.leave.getleaves().subscribe((data)=>{
      this.totalLeaves.set(data.length);
  })

}
showEmpChart(){
  this.activechart.set('employee')
}
showLeaveChart(){
  this.activechart.set('leave')
}
}
