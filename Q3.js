"use strict";
class Bank {
    static totalAccounts = 0;
    accountlist;
    constructor() {
        this.accountlist = [];
    }
    incrementcount() {
        Bank.totalAccounts++;
    }
    addaccount(account) {
        this.accountlist.push(account);
        this.incrementcount();
    }
}
const bank = new Bank();
bank.addaccount('Amul');
bank.addaccount('Tom');
console.log('Total Account :" ${Bank.totalAccounts}');
console.log('Movies : ${bank.accountlist}');
