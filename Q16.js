function filterCustomersByCreditScore(customers) {
  return customers.filter((customer) => customer.creditScore > 800);
}

const customers = [
  { name: "Tom", creditScore: 820 },
  { name: "Jack", creditScore: 790 },
  { name: "Harry", creditScore: 850 },
  { name: "Oggy", creditScore: 800 }
];

const eligibleCustomers = filterCustomersByCreditScore(customers);

console.log("Customers with credit scores above 800:");
eligibleCustomers.forEach((customer) => {
  console.log(`${customer.name}: ${customer.creditScore}`);
});
