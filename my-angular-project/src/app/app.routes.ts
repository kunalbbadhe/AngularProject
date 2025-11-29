import { Routes } from '@angular/router';
import { UserLogin } from './user-login/user-login/user-login';


export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: UserLogin }
];