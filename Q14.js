function fetchAccountDetails(accountId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!accountId) {
        reject(new Error("Account ID is required"));
        return;
      }

      resolve({
        accountId,
        holderName: "Alice",
        balance: 2500,
        status: "Active"
      });
    }, 1000);
  });
}

fetchAccountDetails("ACC-1001")
  .then((accountDetails) => {
    console.log("Account details fetched from bank server:");
    console.log("Holder name:", accountDetails.holderName);
    console.log("Balance:", accountDetails.balance);
    console.log("Status:", accountDetails.status);
  })
  .catch((error) => {
    console.log(error.message);
  });
