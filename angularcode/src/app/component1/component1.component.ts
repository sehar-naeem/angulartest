import { Component } from '@angular/core';
import { MessageService } from '../message.service';
@Component({
  selector: 'app-component1',
  standalone: true,
  imports: [],
  templateUrl: './component1.component.html',
  styleUrl: './component1.component.scss'
})
export class Component1Component {
  list1:number[]=[];
constructor(private _messageService:MessageService){
  this.list1=this._messageService.getlist();
}

getlong(num:any)
{
this._messageService.addnum(num);
this.list1=this._messageService.getlist();
}

}
