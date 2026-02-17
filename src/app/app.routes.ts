import { Routes } from '@angular/router';

import { LoginComponent } from './pages/login/login.component';
import { ForgotComponent } from './pages/forgot/forgot.component';
import { EmailSentComponent } from './pages/email-sent/email-sent.component';

import { LayoutComponent } from './layout/layout.component';
//import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { UsersComponent } from './pages/users/users.component';
import { CreateUserComponent } from './pages/create-user/create-user.component';
//import { SettingsComponent } from './pages/settings/settings.component';

export const routes: Routes = [

  { path: 'login', component: LoginComponent },
  { path: 'forgot', component: ForgotComponent },
  { path: 'email-sent', component: EmailSentComponent },

  
  {
    path: 'app',
    component: LayoutComponent,
    children: [
      //{ path: 'dashboard', component: DashboardComponent },
      { path: 'users', component: UsersComponent },
      { path: 'create-user', component: CreateUserComponent }
      //{ path: 'settings', component: SettingsComponent },
      //{ path: '', pathMatch: 'full', redirectTo: 'dashboard' },
    ],
  },

  // Default: manda al login
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: '**', redirectTo: 'login' },
];


