// Placeholder tests. Expand with real unit tests for helpers.
const assert = require('assert');

describe('VexloreBot', () => {
  it('loads package.json', () => {
    const pkg = require('../package.json');
    assert.strictEqual(pkg.name, 'vexlore');
  });
});
