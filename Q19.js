"use strict";

const addInterest = function (balances) {
  return balances.map((balance) => balance * 1.05);
};

const balances = [1000, 2500, 5000];
const balancesWithInterest = addInterest(balances);

console.log("Original balances:", balances);
console.log("Balances after 5% interest:", balancesWithInterest);
