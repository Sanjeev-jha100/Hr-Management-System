import { Routes } from '@angular/router';
import { Dashboard } from './features/dashboard/dashboard';
import { EmployeeList } from './features/employee-list/employee-list';
import { LeaveList } from './features/leave-list/leave-list';
import { PdfFile } from './features/pdf-file/pdf-file';
import { authGuard } from './guard/auth-guard';
import { Login } from './features/login/login';

export const routes: Routes = [
    {path:'',component:Dashboard},
    {
        path:'employees',component:EmployeeList,canActivate:[authGuard]

    },
    {
        path:'leaves',component:LeaveList,canActivate:[authGuard]
    },
    {
        path:'showpdf',component:PdfFile
    },
    {
        path:'login',component:Login
    }
];
