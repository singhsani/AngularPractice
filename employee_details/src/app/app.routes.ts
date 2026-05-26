import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Dashboard } from './dashboard/dashboard';
import { PageNotFound } from './page-not-found/page-not-found';
import { EmployeeList } from './employee-list/employee-list';

export const routes: Routes = [
    {
        path:'',
        redirectTo:'login',
        pathMatch:'full'
    },
    {
        path:'login',
        component:Login
    },
    {
        path:'dashboard',
        component:Dashboard
    },
    {
        path:'page_not_found',
        component:PageNotFound
    },
    {
        path:'employee-list',
        component:EmployeeList
    }
];
