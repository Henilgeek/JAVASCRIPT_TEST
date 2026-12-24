"use strict";
class Account {
    name;
    accountId;
    balance;
    constructor(name, accountId, balance) {
        this.name = name;
        this.accountId = accountId;
        this.balance = balance;
    }
    displayDetailss() {
        console.log(`Name: ${this.name}`);
        console.log(`Account ID: ${this.accountId}`);
        console.log(`Balance: ${this.balance}`);
    }
}
const account = new Account("Alice", "ACC-1001", 2500);
// Access and display the individual properties.
console.log(account.name);
console.log(account.accountId);
console.log(account.balance);
// Display all details using the class method.
account.displayDetailss();
