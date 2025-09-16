import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MessageService {

  constructor() { }
  list:number[]=[100];
  addnum(num:number)
  {
       this.list.push(num);
  }
  getlist()
  {
    return this.list;
  }
}
