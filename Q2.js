"use strict";
class Customer {
    name;
    customerId;
    accountType;
    address;
    constructor(name, customerId, accountType, address) {
        this.name = name;
        this.customerId = customerId;
        this.accountType = accountType;
        this.address = address;
    }
    displayinfo() {
        console.log("Name :", this.name);
        console.log("customerId :", this.customerId);
        console.log("AccountType:", this.address);
        console.log("Address:", this.address);
    }
}
let c1 = new Customer("Tom", 1, "Saving Account", "Malad");
c1.displayinfo();
