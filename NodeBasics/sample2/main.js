const abc = require("./sub2");
const { sub, sum, mul } = require("./sub1");

console.log("This is Main");
abc();

console.log(sum(5, 7));
