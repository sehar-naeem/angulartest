import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { NgxPaginationModule } from 'ngx-pagination';
import{CommonEngine} from '@angular/ssr';
@Component({
  selector: 'app-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule,NgxPaginationModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  posts: any[] = [];
  errorMsg: string = '';
pageSize:number=10;
currentPage:number=1;

  constructor(private http: HttpClient,private router: Router) {}

  private fb = inject(FormBuilder);

  regform = this.fb.group({
    fid: [''] 
  });

  reset() {
    this.regform.reset();
    this.getdata(); 
  }
ngOnInit()
{
this.getdata();
}
  
getdata() {
  const fid = this.regform.value.fid?.toString().trim();
  const token = localStorage.getItem('token');

  if (!token) {
    alert("No token found. Please login again.");
    this.router.navigate(['/worktest']); // redirect to login
    return;
  }

  this.http.get<any>('https://lms.growpak.store:9090/api/farm/getFarmsByUserId?uid=14657', {
    headers: { Authorization: `Bearer ${token}` }
  }).subscribe({
    next: (res: any) => {
      console.log("Raw API response:", res);

      if (res && Array.isArray(res.data)) {
        if (fid) {
          // ✅ Filter farms by entered id
          this.posts = res.data.filter((farm: any) => String(farm.fid) === fid);

          // ✅ If no farm matches, set error message
          if (this.posts.length === 0) {
            this.errorMsg = `⚠️ Farm with ID ${fid} not found.`;
          } else {
            this.errorMsg = '';
          }
        } else {
      
          this.posts = res.data;
          this.errorMsg = '';
        }
      } else {
        console.error("❌ Unexpected format:", res);
        this.posts = [];
        this.errorMsg = "Invalid response format.";
      }

      console.log("✅ Final farms list to display:", this.posts);
    },
    error: (err) => {
      console.error("❌ Error fetching farms:", err);
      if (err.status === 401) {
        alert("Session expired. Please login again.");
        localStorage.clear();
        this.router.navigate(['/worktest']);
      } else {
        this.errorMsg = "Failed to fetch farms. Please try again.";
      }
    }
  });
}




  trackByFn(index: number, item: any) {
    return item.fid; // unique id
  }

 
  showerror(ControlName: keyof typeof this.regform.controls) {
    const control = this.regform.controls[ControlName];
    return control?.invalid && (control.dirty || control.touched);
  }
}
