import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { CalculatorComponent } from './calculator/calculator.component';
import { LendingComponent } from './lending/lending.component';
import { ReportingComponent } from './reporting/reporting.component';
import { ProductsComponent } from './products/products.component';
import { SettingComponent } from './setting/setting.component';
import { MainComponent } from './main/main.component';
import { ErrorpageComponent } from './errorpage/errorpage.component';

export const routes: Routes = [
    {
        path:'calculator',
        title:'calculator',
        component:CalculatorComponent
    },
    {
        path:'lending',
        title:'lending',
        component:LendingComponent
    },
    {
        path:'reporting',
        title:'reporting',
        component:ReportingComponent
    },
    {
        path:'products',
        title:'products',
        component:ProductsComponent
    },
    {
        path:'setting',
        title:'setting',
        component:SettingComponent
    },
    {
        path:'dashboard',
        title:'Dashboardr',
        component:MainComponent
    },
    {
        path:'',
        title:'404 pagenotfound',
        redirectTo:'pagenotfounded',
       pathMatch:'full'
    },
    {
        path:'**',
        component:ErrorpageComponent
    }

];
