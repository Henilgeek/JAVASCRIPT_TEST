"use strict";
class BankUser {
    name;
    constructor(name) {
        this.name = name;
    }
}
class AccountHolder extends BankUser {
    accountNumber;
    constructor(name, accountNumber) {
        super(name);
        this.accountNumber = accountNumber;
    }
    getDetails() {
        return `Name: ${this.name}, Account Number: ${this.accountNumber}`;
    }
    getRole() {
        return "Account Holder";
    }
}
class Manager extends BankUser {
    department;
    constructor(name, department) {
        super(name);
        this.department = department;
    }
    getDetails() {
        return `Name: ${this.name}, Department: ${this.department}`;
    }
    getRole() {
        return "Manager";
    }
}
const accountholder = new AccountHolder('Tom', '1');
const manager = new Manager("Jack", "IT");
console.log(accountholder.getDetails());
console.log(accountholder.getRole());
console.log(manager.getDetails());
console.log(manager.getRole());
