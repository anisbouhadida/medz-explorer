import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home-page').then((module) => module.HomePage),
  },
  {
    path: 'medicines',
    loadComponent: () =>
      import('./features/medicine/medicine-search-page/medicine-search-page').then(
        (module) => module.MedicineSearchPage,
      ),
  },
  {
    path: 'medicine/:id',
    loadComponent: () =>
      import('./features/medicine/medicine-details-page/medicine-details-page').then(
        (module) => module.MedicineDetailsPage,
      ),
  },
];
