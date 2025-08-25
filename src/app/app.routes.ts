import { Routes } from '@angular/router';
import { InvoicesPageComponent } from './features/invoices/pages/invoices-page/invoices-page.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'invoices' },
  { path: 'invoices', component: InvoicesPageComponent },
];
