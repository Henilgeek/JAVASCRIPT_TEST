class Bank {

    static  totalAccounts : number = 0;
    accountlist: string[];

    constructor(){
        this.accountlist = [];
    }
    incrementcount(): void {
        Bank.totalAccounts ++;
    }
    addaccount(account : string): void{
        this.accountlist.push(account);
        this.incrementcount();
    }
}

const bank = new Bank();
bank.addaccount('Amul');
bank.addaccount('Tom');
console.log('Total Account :" ${Bank.totalAccounts}');
console.log('Movies : ${bank.accountlist}');




