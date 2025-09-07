import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard';
import { ProfileComponent } from './profile/profile';
import { TopicsComponent } from './topics/topics';
import { authGuard } from './core/auth.guard';
import { LoginComponent } from './auth/login/login';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'profile', component: ProfileComponent, canActivate: [authGuard] },
  { path: 'my-topics', component: TopicsComponent, canActivate: [authGuard], data: { type: 'my' } },
  { path: 'all-topics', component: TopicsComponent, canActivate: [authGuard], data: { type: 'all' } },
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' }
];
