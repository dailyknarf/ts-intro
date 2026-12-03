"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// param type annotation
function add(a, b) {
    return a + b;
}
let sum1 = add(12, 23.4);
console.log(sum1);
// param type annotation with function return type
function add_values(a, b) {
    return a + b;
}
//funcs that dont return a value : void 
function greeting(name) {
    console.log("Hello ", name);
}
greeting("Jack");
function hello(name) {
    console.log(`Hello ${name}`);
}
hello("Anne");
hello();
//# sourceMappingURL=function.js.map