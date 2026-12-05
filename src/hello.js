function greet() {
  return "Hello, World!";
}

function add(a, b) {
  return a + b;
}

if (require.main === module) {
  console.log(greet());
}

module.exports = { greet, add };
