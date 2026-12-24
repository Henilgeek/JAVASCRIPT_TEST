 abstract class BankUser {
  constructor(public name: string) {}

  abstract getDetails(): string;
  abstract getRole(): string;
}

 class AccountHolder extends BankUser {
  constructor(name: string, public accountNumber: string) {
    super(name);
  }

  getDetails(): string {
    return `Name: ${this.name}, Account Number: ${this.accountNumber}`;
  }

  getRole(): string {
    return "Account Holder";
  }
}

  class Manager extends BankUser {
  constructor(name: string, public department: string) {
    super(name);
  }

  getDetails(): string {
    return `Name: ${this.name}, Department: ${this.department}`;
  }

  getRole(): string {
    return "Manager";
  }
}

const accountholder = new AccountHolder('Tom', '1');
const manager = new Manager("Jack","IT");
console.log(accountholder.getDetails());
console.log(accountholder.getRole());
console.log(manager.getDetails());
console.log(manager.getRole());





