export class MenuItems {
    public static readonly ADD_NEW_MENU = [
        { name: "Expense", link: '/add-transaction' },
        { name: "Income", link: '/add-transaction' },
        { name: "Transfer", link: '/add-transfer' },
        { name: "Account", link: '/add-account' },
        { name: "Category", link: '/add-category' },
        { name: "Merchant", link: '/add-merchant' }
    ];

    public static readonly SIDE_BAR_MENU = [
        { name: "Transactions", icon: "fa-money-check", link: '/transactions' },
        { name: "Accounts", icon: "fa-building-columns", link: '/accounts' },
        { name: "Categories", icon: "fa-layer-group", link: '/categories' },
        { name: "Merchants", icon: "fa-store", link: '/merchants' },
        { name: "Reports", icon: "fa-chart-simple", link: '/reports' }
    ];

}