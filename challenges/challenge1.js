function printPatternUsingLoops(n) {
  for (let row = 1; row <= n; row += 1) {
    let line = "";
    for (let value = row; value >= 1; value -= 1) {
      line += value;
    }
    console.log(line);
  }
}

function printPatternUsingArray(n) {
  for (let row = 1; row <= n; row += 1) {
    const line = Array.from({ length: row }, (_, index) => row - index).join("");
    console.log(line);
  }
}

function reverseUsingBuiltIns(text) {
  return text.split("").reverse().join("");
}

function reverseUsingLoop(text) {
  let reversed = "";
  for (let index = text.length - 1; index >= 0; index -= 1) {
    reversed += text[index];
  }
  return reversed;
}

function reverseUsingRecursion(text) {
  if (text.length <= 1) {
    return text;
  }
  return reverseUsingRecursion(text.slice(1)) + text[0];
}

function removeDuplicatesUsingSet(values) {
  return [...new Set(values)];
}

function removeDuplicatesUsingFilter(values) {
  return values.filter((value, index) => values.indexOf(value) === index);
}

function removeDuplicatesUsingReduce(values) {
  return values.reduce((uniqueValues, value) => {
    if (!uniqueValues.includes(value)) {
      uniqueValues.push(value);
    }
    return uniqueValues;
  }, []);
}

console.log("Question 1: Pattern using loops");
printPatternUsingLoops(5);

console.log("\nQuestion 1: Pattern using Array.from");
printPatternUsingArray(5);

console.log("\nQuestion 2: Reverse string");
const text = "Bhaskara";
console.log(reverseUsingBuiltIns(text));
console.log(reverseUsingLoop(text));
console.log(reverseUsingRecursion(text));

console.log("\nQuestion 3: Remove duplicates");
const numbers = [1, 2, 3, 6, 4, 3, 7, 4, 2, 6, 8, 2, 5, 9, 0, 1];
console.log(removeDuplicatesUsingSet(numbers));
console.log(removeDuplicatesUsingFilter(numbers));
console.log(removeDuplicatesUsingReduce(numbers));
