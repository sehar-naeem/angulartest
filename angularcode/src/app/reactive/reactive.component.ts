import { CommonModule, JsonPipe } from '@angular/common';
import { Component,inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule,FormBuilder, Validators} from '@angular/forms';
import { register } from 'module';

@Component({
  selector: 'app-reactive',
  standalone: true,
  imports: [ReactiveFormsModule,JsonPipe,CommonModule],
  templateUrl: './reactive.component.html',
  styleUrl: './reactive.component.scss'
})
export class ReactiveComponent {
  private fb = inject(FormBuilder);

  // Build the form with validators
  regform = this.fb.group({
    fname: ['', [Validators.required, Validators.minLength(2)]],
    lname: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
  });
   reset() {
    this.regform.reset();
  }
  onSubmit() {
    if (this.regform.valid) {
      console.log('Form Submitted:', this.regform.value);
      alert('Form submitted successfully!');
    } else {
      console.log('Form is invalid');
      alert('Please fill all required fields.');
    }
  }

  // Helper to show errors only after user interaction or after submit
  showError(controlName: keyof typeof this.regform.controls) {
    const control = this.regform.controls[controlName];
    return control.invalid && (control.dirty || control.touched);
  }
}