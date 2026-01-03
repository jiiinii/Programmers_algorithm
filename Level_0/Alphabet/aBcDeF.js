const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
});

let arr = [];

rl.on("line", function (line) {
  arr = [line];
}).on("close", function () {
  str = input[0];
  let value = "";
  for (i = 0; i < str.length; i++) {
    if (str[i] === str[i].toUpperCase()) {
      value += str[i].toLowerCase();
    } else {
      value += str[i].toUpperCase();
    }
    console.log(value);
  }
});

/**
 * 대소문자 바꿔서 출력하기
 * toUpperCase() - 소문자를 대문자로 올리기
 * toLowerCase() - 대문자를 소문자로 내리기
 *
 */
