import { Routes } from '@angular/router';
import { WorktestComponent } from './worktest/worktest.component';
import { DashboardComponent } from './dashboard/dashboard.component';
export const routes: Routes = [
    {
        path:'login',
        component:WorktestComponent
    },
    {
        path:'Dashboard',
        component:DashboardComponent
    },
    {
        path:'',
        component:WorktestComponent
    }
];
