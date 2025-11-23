const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin, // 입력을 받는 곳
});

let input = []; // 빈 배열 객체

rl.on("line", function (line) {
  input = line.split(" "); // 빈칸을 기준으로 입력값을 쪼갬
}).on("close", function () {
  console.log(`a = ${Number(input[0])}\nb = ${Number(input[1])}`);
});
