const minimum_balance = 1000;

function validateBalance(balance) {
  if (balance < minimum_balance) {
    throw new Error(
      `Balance ${balance} is below the minimum required balance of ${minimum_balance}`
    );
  }

  console.log(`Balance ${balance} meets the minimum required balance.`);
}

try {
  validateBalance(750);
} catch (error) {
  console.log(error.message);
}
