import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormLoginComponent } from './form-login/form-login.component';
import { TableLoginComponent } from './table-login/table-login.component';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
@NgModule({
  declarations: [
    AppComponent,
    FormLoginComponent,
    TableLoginComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    RouterModule.forRoot([
      {
        path:'login',
        component:FormLoginComponent
      },
      {
        path:'table-login',
        component:TableLoginComponent
      }
    ]),
  ],
 
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
