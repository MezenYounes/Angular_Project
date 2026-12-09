import { Routes } from '@angular/router';
import { ConferenceList } from './conference-list/conference-list';

export const routes: Routes = [
  { path: '', component: ConferenceList },
  {
    path: 'detail/:id',
    loadComponent: () =>
      import('./confdetails/confdetails').then((m) => m.Confdetails),
  }
];