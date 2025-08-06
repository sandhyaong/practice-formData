import { Component } from '@angular/core';
import { Data } from '@angular/router';
import { LoginServiceService } from '../login-service.service';

@Component({
  selector: 'app-table-login',
  templateUrl: './table-login.component.html',
  styleUrls: ['./table-login.component.css']
})
export class TableLoginComponent {
  data: any[]=[];

constructor(private sr:LoginServiceService){

  this.sr.formData1.subscribe((res:any)=>{
    this.data=res;
    console.log(this.data)
  })

}
}
