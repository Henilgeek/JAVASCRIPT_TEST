function fetchTransactionHistory(customerId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!customerId) {
        reject(new Error("Customer ID is required"));
        return;
      }

      resolve([
        { id: "TXN-001", type: "Deposit", amount: 1500 },
        { id: "TXN-002", type: "Withdrawal", amount: 500 },
        { id: "TXN-003", type: "Deposit", amount: 750 }
      ]);
    }, 1000);
  });
}

async function displayTransactionHistory(customerId) {
  try {
    const transactions = await fetchTransactionHistory(customerId);

    console.log(`Transaction history for customer ${customerId}:`);
    transactions.forEach((transaction) => {
      console.log(
        `${transaction.id} - ${transaction.type}: ${transaction.amount}`
      );
    });
  } catch (error) {
    console.log(error.message);
  }
}

displayTransactionHistory("CUST-1001");
