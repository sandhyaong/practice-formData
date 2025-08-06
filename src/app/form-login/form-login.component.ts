import { Component } from '@angular/core';
import { FormControl, FormBuilder } from '@angular/forms';
import { LoginServiceService } from '../login-service.service';

@Component({
  selector: 'app-form-login',
  templateUrl: './form-login.component.html',
  styleUrls: ['./form-login.component.css']
})
export class FormLoginComponent {
  
  constructor(private fb:FormBuilder,private login:LoginServiceService){}
    loginForm = this.fb.group({
    firstName: new FormControl(''),
    lastName: new FormControl(''),
  });
  
  onSubmit() {
    console.log(this.loginForm.value);
    this.login.addNewData(this.loginForm.value)
  }
 
}

