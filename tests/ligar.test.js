const test = require('node:test');
const assert = require('node:assert');
const { decidirBomba } = require('../src/bomba.js');

test('liga abaixo de 30%', () => assert.equal(decidirBomba(29, false), true));
test('em 30% continua desligada', () => assert.equal(decidirBomba(30, false), false));
