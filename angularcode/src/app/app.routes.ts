import { Routes } from '@angular/router';
import { PostComponent } from './post/post.component';
import { WorktestComponent } from './worktest/worktest.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { authenticationGuard} from './authentication.guard';


export const routes: Routes = [
   
   {
    path:'',
    component: WorktestComponent
   },
   {
      path:'login',
      component:WorktestComponent,
   },
    {
      path:'dashboard',
      component:DashboardComponent,canActivate: [authenticationGuard]
   }

];
