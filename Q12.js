class InvalidReferralCode extends Error {
  constructor(referralCode) {
    super(`Invalid referral code: ${referralCode}`);
    this.name = "InvalidReferralCode";
  }
}

function openAccount(customerName, referralCode) {
  const validReferralCodes = ["WELCOME100", "SAVE2026"];

  if (!validReferralCodes.includes(referralCode)) {
    throw new InvalidReferralCode(referralCode);
  }

  return {
    customerName,
    referralCode,
    status: "Account opened"
  };
}

try {
  const account = openAccount("Alice", "INVALID-CODE");
  console.log(account);
} catch (error) {
  if (error instanceof InvalidReferralCode) {
    console.log(`${error.name}: ${error.message}`);
  } else {
    throw error;
  }
}
