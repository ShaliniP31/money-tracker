import { Routes } from '@angular/router';
import { Transactions } from './modules/transactions/transactions';
import { Accounts } from './modules/accounts/accounts';
import { Categories } from './modules/categories/categories';
import { Merchants } from './modules/merchants/merchants';
import { Reports } from './modules/reports/reports';
import { AddTransaction } from './modules/add-transaction/add-transaction';
import { AddTransfer } from './modules/add-transfer/add-transfer';
import { AddAccount } from './modules/add-account/add-account';
import { AddMerchant } from './modules/add-merchant/add-merchant';
import { AddCategory } from './modules/add-category/add-category';

export const routes: Routes = [
    {
        path: 'transactions',
        data: { showSideBar: true, showAddButton: true },
        component: Transactions
    },
    {
        path: 'accounts',
        data: { showSideBar: true, showAddButton: true },
        component: Accounts
    },
    {
        path: 'categories',
        data: { showSideBar: true, showAddButton: true },
        component: Categories
    }, {
        path: 'merchants',
        data: { showSideBar: true, showAddButton: true },
        component: Merchants
    }, {
        path: 'reports',
        data: { showSideBar: true, showAddButton: true },
        component: Reports
    }, {
        path: 'add-transaction',
        data: { showSideBar: false, showAddButton: false },
        component: AddTransaction
    }, {
        path: 'add-transfer',
        data: { showSideBar: false, showAddButton: false },
        component: AddTransfer
    }, {
        path: 'add-account',
        data: { showSideBar: false, showAddButton: false },
        component: AddAccount
    }, {
        path: 'add-merchant',
        data: { showSideBar: false, showAddButton: false },
        component: AddMerchant
    }, {
        path: 'add-category',
        data: { showSideBar: false, showAddButton: false },
        component: AddCategory
    },
    {
        path: '**',
        redirectTo: 'transactions'
    }
];
