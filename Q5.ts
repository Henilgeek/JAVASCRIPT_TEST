 function getAccountInfo<T>(info: T): T {
  return info;
}

console.log(getAccountInfo<string>("Tom"));
console.log(getAccountInfo<string>("101"));
console.log(getAccountInfo<number>(25000));