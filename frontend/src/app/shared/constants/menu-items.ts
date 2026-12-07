export class MenuItems {
    public static readonly ADD_NEW_MENU = [
        { name: "Expense" },
        { name: "Income" },
        { name: "Transfer" },
        { name: "Account" },
        { name: "Category" },
        { name: "Merchant" }
    ];

    public static readonly SIDE_BAR_MENU = [
        { name: "Transactions", icon: "fa-money-check", link: '/transactions' },
        { name: "Accounts", icon: "fa-layer-group" }
        // { name: "Categories" },
        // { name: "Merchants" },
        // { name: "Reports" }
    ];

}