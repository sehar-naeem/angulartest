import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-component4',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './component4.component.html',
  styleUrl: './component4.component.scss'
})
export class Component4Component {
register(regdata:NgForm)
{
  console.log(regdata.value); 
  console.log(regdata.valid);
}
}
