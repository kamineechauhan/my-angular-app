

import { Routes } from '@angular/router';
import { LoginComponent } from './login.component';
import { PeopleComponent } from './people/people.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AdminLayoutComponent } from './layout/admin-layout.component';
export const routes: Routes = [

  // ✅ LOGIN PAGE
  { path: '', component: LoginComponent },

  // ✅ MAIN APP LAYOUT
  {
    path: 'app',
    component: AdminLayoutComponent,
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'people', component: PeopleComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' } // default inside app
    ]
  },

  // ✅ INVALID ROUTE HANDLE
  { path: '**', redirectTo: '' }

];
