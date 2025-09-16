import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  login(userid:any,password:any)
  {
    if(userid=="sehar naeem"&&password=="woodwork")
    {
      sessionStorage.setItem("isloggedin","true");
    }
    else{
      sessionStorage.setItem("isloggedin","false");
    }
  }
}
