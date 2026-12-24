const accountNumbers = ["1001", "1002", "1003"];

const [firstAccountNumber, secondAccountNumber] = accountNumbers;

console.log("First account number:", firstAccountNumber);
console.log("Second account number:", secondAccountNumber);

const account = {
  accountNumber: "1001",
  holderName: "John Doe",
  balance: 25000
};

const { accountNumber, holderName, balance } = account;

console.log("Account details:");
console.log("Account number:", accountNumber);
console.log("Holder name:", holderName);
console.log("Balance:", balance);