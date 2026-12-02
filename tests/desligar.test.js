const test = require('node:test');
const assert = require('node:assert');
const { decidirBomba } = require('../src/bomba.js');

test('desliga acima de 60%', () => assert.equal(decidirBomba(61, true), false));
test('em 60% continua ligada', () => assert.equal(decidirBomba(60, true), true));
test('não liga de novo antes de cair abaixo de 30%', () => assert.equal(decidirBomba(45, false), false));
