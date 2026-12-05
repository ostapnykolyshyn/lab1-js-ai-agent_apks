const { greet, add } = require("../src/hello");

test("BasicAddition", () => {
  expect(add(2, 3)).toBe(5);
});

test("Greeting", () => {
  expect(greet()).toBe("Hello, World!");
});
