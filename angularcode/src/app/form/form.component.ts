import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient, HttpParams } from '@angular/common/http';
import { map } from 'rxjs';


@Component({
  selector: 'app-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.scss']
})
export class FormComponent {
  ngOnInit() {
    this.getdata();
  }
  posts: any[] = [];

  constructor(private http: HttpClient) { }

  private fb = inject(FormBuilder);

  regform = this.fb.group({
    fname: ['', [Validators.required, Validators.minLength(1)]],
    lname: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.minLength(1)]]
  });

  reset() {
    this.regform.reset();
  }

  onsubmit() {
    //throwing data for the console
    if (this.regform.valid) {
      console.log('form submitted', this.regform.value);
      alert('form been submitted successfully');
    }
    else if (this.regform.invalid) {
      alert('submit your form correctly');
      console.log('error in submitting!!!!!');
    }
    const postdata = this.regform.value;
    this.http
      .post(
        'https://api.agify.io/?name=meelad/posts.json',
        postdata
      )
      .subscribe((res) => {
        console.log('✅ Data saved:', res);
        this.getdata(); // refresh table after saving
      });
  }

  getdata() {
    const params=new HttpParams()
    .set('name','meelad')
    .set('age','19');
    this.http
      .get(
        'https://api.agify.io',{ params: params }
      )
      .subscribe((res: any) => {
        this.posts = [res];
        console.log('✅ Data fetched:', this.posts);
      });
  }
  onclearpost(event: Event) 
  {
    event.preventDefault();
    this.
    http.
    delete('https://api.agify.io/?name=meelad').
    subscribe((res) => {
        this.getdata();
      }
      )
  }

updateuser(userid:number,updateduser:any)
{
return this.http.put('https://api.agify.io/?name=meelad/${userid}',updateduser);
}

  //validations errors
  showerror(ControlName: keyof typeof this.regform.controls) {
    const control = this.regform.controls[ControlName];
    return control?.invalid && (control.dirty || control.touched);
  }
}
