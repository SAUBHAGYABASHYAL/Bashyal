
const { expect } = require('chai');
const mylib = require('../mylib');

describe("arithmetic operations", function () {
  
  before(function () {
    console.log("➡️ Starting test suite...");
  });

  after(function () {
    console.log("✅ Finished test suite!");
  });

  it("should add correctly", function () {
    expect(mylib.add(2, 3)).to.equal(5);
  });

  it("should subtract correctly", function () {
    expect(mylib.sub(5, 2)).to.equal(3);
  });

  it("should multiply correctly", function () {
    expect(mylib.multiply(3, 4)).to.equal(12);
  });

  it("should do division correctly", function () {
    expect(mylib.division(10, 2)).to.equal(5);
  });

  it("should throw cannot divide by zero", function () {
    expect(() => mylib.division(10, 0)).to.throw("Cannot divide by zero!!");
  });

});
