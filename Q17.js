"use strict";

function getTotalBranchBalance(accounts) {
  return accounts.reduce((total, account) => total + account.balance, 0);
}

const accounts = [
  { accountId: "1001", balance: 2500 },
  { accountId: "1002", balance: 1750 },
  { accountId: "1003", balance: 4200 },
  { accountId: "1004", balance: 980 }
];

const totalBalance = getTotalBranchBalance(accounts);

console.log(`Total balance across all accounts: ${totalBalance}`);
