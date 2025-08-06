import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { FormLoginComponent } from './form-login/form-login.component';
import { TableLoginComponent } from './table-login/table-login.component';

const routes: Routes = [
  
  {
    path:'login',
    component:FormLoginComponent
  },
  {
    path:'table-login',
    component:TableLoginComponent
  }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
