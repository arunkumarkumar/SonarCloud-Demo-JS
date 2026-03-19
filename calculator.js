/**
 * Simple Calculator Module
 * Designed for SonarCloud static analysis demo
 */

/**
 * Adds two numbers
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function add(a, b) {
  return a + b;
}

/**
 * Subtracts b from a
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function subtract(a, b) {
  return a - b;
}

/**
 * Multiplies two numbers
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function multiply(a, b) {
  return a * b;
}

/**
 * Divides a by b
 * @param {number} a
 * @param {number} b
 * @returns {number}
 * @throws {Error} If b is zero
 */
function divide(a, b) {
  if (b === 0) {
    throw new Error("Division by zero is not allowed");
  }
  return a / b;
}

/**
 * Returns the square of a number
 * @param {number} n
 * @returns {number}
 */
function square(n) {
  return n * n;
}

module.exports = { add, subtract, multiply, divide, square };
