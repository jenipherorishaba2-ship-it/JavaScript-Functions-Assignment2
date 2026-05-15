// 1. Calculate the sum of two numbers
function sum(a, b) {
  return a + b;
}

// Example usage for sum
const total = sum(5, 3);
console.log('Sum of 5 and 3: ' + total);

// 2. Function to square numbers
function square(num) {
  return num * num;
}

console.log('\n--- Squaring numbers 1 to 10 ---');
for (let i = 1; i <= 10; i++) {
  const squared = square(i);
  console.log(i + ' ----> ' + squared);
}

// 3. Function to return the maximum of 3 numbers
function findMax(num1, num2, num3) {
  return Math.max(num1, num2, num3);
}

console.log('\n--- Finding Maximum of 3 Numbers ---');
const input1 = prompt('Enter first number:');
const input2 = prompt('Enter second number:');
const input3 = prompt('Enter third number:');

const num1 = Number(input1);
const num2 = Number(input2);
const num3 = Number(input3);

const maximum = findMax(num1, num2, num3);
console.log('The maximum of ' + num1 + ', ' + num2 + ', and ' + num3 + ' is: ' + maximum);
