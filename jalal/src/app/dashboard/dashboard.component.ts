import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { AuthService } from '../authentication.service';
import { SessionService } from '../session.service';
import { HighlightPipe } from '../highlight.pipe';
@Component({
  selector: 'app-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule,HighlightPipe],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  posts: any[] = [];
  errorMsg: string = '';

  filteredPosts: any[] = []; // ✅ for pagination
  paginatedPosts: any[] = [];
  pageSize: number = 10;
  currentPage: number = 1;
  totalPages: number = 0;
  pages: number[] = [];

  constructor(private http: HttpClient, private router: Router, private auth: AuthService, private sessionService: SessionService) { }

  private fb = inject(FormBuilder);

  regform = this.fb.group({
    search: ['']
  });

  ngOnInit() {
    this.getdata();
  }

  reset() {
    this.regform.reset();
    this.getdata();
  }

  getdata() {
    const searchValue = this.regform.value.search?.toString().trim().toLowerCase();
    const token = localStorage.getItem('token');

    if (!token) {
      alert("No token found. Please login again.");
      this.router.navigate(['/worktest']);
      return;
    }

    this.http.get<any>('https://lms.growpak.store:9090/api/farm/getFarmsByUserId?uid=14657', {
      headers: { Authorization: `Bearer ${token}` }
    }).subscribe({
      next: (res: any) => {
        if (res && Array.isArray(res.data)) {
          if (searchValue) {
            this.filteredPosts = res.data.filter((farm: any) => {
              const dateObj = new Date(farm.created_at);

              const dateString =
                dateObj.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }).toLowerCase() + " " + // "20 Apr 2025"
                dateObj.toLocaleDateString("en-GB", { month: "short", year: "numeric" }).toLowerCase() + " " + // "Apr 2025"
                dateObj.toLocaleDateString("en-GB", { month: "long", year: "numeric" }).toLowerCase() + " " + // "April 2025"
                dateObj.toLocaleDateString("en-GB", { day: "2-digit", month: "long" }).toLowerCase();         // "20 April"
                dateObj.toLocaleDateString("en-GB", { month: "short", day: "2-digit" }).toLowerCase();//apr 20
                dateObj.toLocaleDateString("en-GB", { day: "2-digit", month: "short" }).toLowerCase();
              return (
                String(farm.fid).toLowerCase().includes(searchValue) ||
                String(farm.farmer_id).toLowerCase().includes(searchValue) ||
                farm.farm_name.toLowerCase().includes(searchValue) ||
                farm.crop_name.toLowerCase().includes(searchValue) ||
                dateString.includes(searchValue) ||
                farm.province.toLowerCase().startsWith(searchValue) ||
                farm.city.toLowerCase().includes(searchValue) ||
                farm.farmer_name.toLowerCase().includes(searchValue)
              );
            });
          } else {
            this.filteredPosts = res.data;
          }

          this.errorMsg = this.filteredPosts.length === 0 ? "⚠️ No matching search found." : "";
          this.totalPages = Math.ceil(this.filteredPosts.length / this.pageSize);
          this.changePage(1);
        } else {
          this.filteredPosts = [];
          this.paginatedPosts = [];
          this.errorMsg = "Invalid response format.";
        }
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

  paginateData() {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.paginatedPosts = this.filteredPosts.slice(startIndex, endIndex);
  }

  updatePagination() {
    const maxVisiblePages = 5;
    const halfVisiblePages = Math.floor(maxVisiblePages / 2);
    this.pages = [];

    if (this.totalPages <= maxVisiblePages) {
      this.pages = Array.from({ length: this.totalPages }, (_, i) => i + 1);
    } else {
      let startPage = Math.max(1, this.currentPage - halfVisiblePages);
      let endPage = Math.min(this.totalPages, this.currentPage + halfVisiblePages);

      if (endPage - startPage < maxVisiblePages - 1) {
        if (startPage === 1) {
          endPage = startPage + maxVisiblePages - 1;
        } else {
          startPage = endPage - maxVisiblePages + 1;
        }
      }
      this.pages = Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i);
    }
  }

  changePage(page: number) {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    this.paginateData();
    this.updatePagination();
  }



}
