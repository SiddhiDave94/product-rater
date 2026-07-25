import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { RateComponent } from './pages/rate/rate';
import { LikedComponent } from './pages/liked/liked';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'review', component: RateComponent },
  { path: 'favorites', component: LikedComponent },
  { path: '**', redirectTo: '' },
];