import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { AddFund } from './add-fund/add-fund';
import { EditFund } from './edit-fund/edit-fund';

export const routes: Routes = [
    {path: '', redirectTo: 'login', pathMatch:'full'},
    {path: 'login', loadComponent: ()=> import('./features/auth/login/login').then(m=>m.Login)},
    {path: 'funds', loadComponent: ()=> import('./funds/funds').then(m=>m.Funds)},
    {path: 'addfund', loadComponent: ()=> import('./add-fund/add-fund').then(m=>m.AddFund)}
    ,{path: 'funds/edit/:schemeCode', component:EditFund}
];
