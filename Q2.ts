class Customer {
    name : string;
    customerId :  number;
    accountType : string;
    address :   string;
    constructor( name : string, customerId : number, accountType : string ,address : string) {
        this.name = name;
        this.customerId = customerId;
        this.accountType = accountType;
        this.address = address;
    }
    displayinfo() {
        console.log("Name :",this.name);
        console.log("customerId :",this.customerId);
        console.log("AccountType:",this.address);
        console.log("Address:",this.address);
    }
}
let c1 = new Customer("Tom",1,"Saving Account","Malad");

c1.displayinfo();