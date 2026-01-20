import { Routes } from '@angular/router';
import { SignUpComponent } from './components/sign-up/sign-up.component';
import { LoginLayoutComponent } from './components/login-layout/login-layout.component';
import { NotFoundComponent } from './not-found/not-found.component';

export const routes: Routes = [
  {
    path: 'signUp',
    component: SignUpComponent
  },
  {
    path: 'login',
    component: LoginLayoutComponent
  },
  {
    path: '',
    component: LoginLayoutComponent
  },
  {
    path: '**',
    component: NotFoundComponent
  }
];
