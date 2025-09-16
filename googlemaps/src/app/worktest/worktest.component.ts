import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { AuthService } from '../authentication.service';
import { Router } from '@angular/router';
import { FormComponent } from '../form/form.component';
import { SessionService } from '../session.service';
import { HttpClient } from '@angular/common/http';
@Component({
  selector: 'app-worktest',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormComponent],
  templateUrl: './worktest.component.html',
  styleUrls: ['./worktest.component.scss']
})
export class WorktestComponent {
  errorMessage: string | null = null;
  ngonInit() {
  }
  posts: any[] = [];
  constructor(private http:HttpClient, private auth: AuthService,private sessionService: SessionService, private router: Router) { }
  private fb = inject(FormBuilder);

  regform = this.fb.group
    ({
      phone: ['', [Validators.required, Validators.minLength(11)]],
      password: ['', [Validators.required, Validators.minLength(4)]],

    });
  //reset button
  reset() {
    this.regform.reset();
  }
  //submit button
  showPopup = false;
  submit() {
  if (this.regform.invalid) {
    alert('submit your form correctly');
    return;
  }

  const phone = this.regform.value.phone as string;
  const password = this.regform.value.password as string;

  this.auth.login(phone, password).subscribe({
    next: (res: any) => {
      console.log("Login response:", res);

      const token = res.data?.token;
      if (!token) {
        alert("❌ No token found in response!");
        return;
      }

      // Save token & expiry (example: 1 minute session)
      const expiry = Date.now() + 60*1000* 1000;
      localStorage.setItem('token', token);
      localStorage.setItem('expiry', expiry.toString());

      // Start session timer
      this.auth.startSession(expiry);

      // Go to dashboard
      this.router.navigate(['/dashboard']);
    },
    error: (err) => {
      console.error(" Login failed:", err);
      this.showPopup = true;
      setTimeout(() => (this.showPopup = false), 5000);
    }
  });
}



  showerror(ControlName: keyof typeof this.regform.controls) 
  {
    const control = this.regform.controls[ControlName];
    return control?.invalid && (control.dirty || control.touched);
  }
}

