import { getLocaleDateFormat } from '@angular/common';
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs/internal/BehaviorSubject';

@Injectable({
  providedIn: 'root'
})
export class LoginServiceService {
  formData1:BehaviorSubject<any>=new BehaviorSubject([])
  constructor() { }

  addNewData ( userData: any ){
    let data: any[] = []
    this.formData1.subscribe(r=> data = r )
    data.push(userData)
    this.formData1.next(data)
  }

}