const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
});

let arr = [];

rl.on("line", function (line) {
  arr = line.split(" ");
}).on("close", function () {
  str = input[0];
  num = Number(input[1]);
  console.log(str.repeat(num));
});

/**
 * repeat()
 * * 문자열을 지정된 횟수만큼 반복하여 새로운 문자열로 반환하는 기능
 */
