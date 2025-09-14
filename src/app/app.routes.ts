import { Routes } from '@angular/router';
import { Home } from './home/home';
import { CreateJob } from './create-job/create-job';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'home', component: Home },
  { path: 'create-job', component: CreateJob },
];
