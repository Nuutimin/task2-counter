const assert = require('assert');
const counter = require('../src/counter');

describe('Counter', function () {

  beforeEach(function () {
    counter.reset();
  });

  it('read palauttaa 0 alussa', function () {
    assert.strictEqual(counter.read(), 0);
  });

  it('increase kasvattaa arvoa yhdellä', function () {
    counter.increase();
    assert.strictEqual(counter.read(), 1);
  });

  it('increase kasvattaa arvoa useita kertoja', function () {
    counter.increase();
    counter.increase();
    counter.increase();
    assert.strictEqual(counter.read(), 3);
  });

  it('reset nollaa laskurin', function () {
    counter.increase();
    counter.increase();
    counter.reset();
    assert.strictEqual(counter.read(), 0);
  });

});