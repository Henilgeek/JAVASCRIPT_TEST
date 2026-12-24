class Account {
  constructor(
    public name: string,
    public accountId: string,
    public balance: number
  ) {}

  displayDetailss(): void {
    console.log(`Name: ${this.name}`);
    console.log(`Account ID: ${this.accountId}`);
    console.log(`Balance: ${this.balance}`);
  }
}

const account = new Account("Jack", "101", 2500);

// Access and display the individual properties.
console.log(account.name);
console.log(account.accountId);
console.log(account.balance);

// Display all details using the class method.
account.displayDetailss();
