import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserLogin } from './user-login/user-login';



@NgModule({
  imports: [CommonModule, UserLogin],
  exports: [UserLogin]
})
export class UserLoginModule { }
