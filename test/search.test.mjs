import test from 'node:test'; import assert from 'node:assert';
test('price filter logic',()=>{const rows=[{price:10},{price:30}].filter(l=>l.price<=20);assert.equal(rows.length,1);});
