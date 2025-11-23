const fs = require("fs");
const input = fs.readFileSync("./output.txt").toString().trim();
console.log(input);

/**
 * toString()
 *  문자열 변환

 * trim()
 *  문자열의 양 끝에서 공백을 제거한 새로운 문자열을 반환하는 함수
 *  문자열 중간의 공백은 유지 된다.
 */
