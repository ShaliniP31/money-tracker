import { Routes } from '@angular/router';
import { Transactions } from './modules/transactions/transactions';

export const routes: Routes = [
    {
        path: 'transactions',
        data: { showSideBar: true },
        component: Transactions
    }, 
    {
        path: '**',
        redirectTo: 'transactions'
    }
];
