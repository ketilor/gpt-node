import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { formatColorName, getRandomPalette, palettes } from '../palette.js';

describe('formatColorName', () => {
  it('returns a friendly name for a known hex value', () => {
    assert.equal(formatColorName('#5727c3'), 'Indigo Pulse');
  });

  it('handles uppercase hex values', () => {
    assert.equal(formatColorName('#F72585'), 'Magenta Beam');
  });

  it('returns "Custom" for unknown hex values', () => {
    assert.equal(formatColorName('#123456'), 'Custom');
  });
});

describe('getRandomPalette', () => {
  it('selects a palette using the provided random generator', () => {
    const fakeRandom = () => 0.2; // maps to index 2 when palettes.length === 10
    assert.deepEqual(getRandomPalette(fakeRandom), palettes[2]);
  });

  it('returns a palette from the predefined list', () => {
    const palette = getRandomPalette(() => 0.99);
    assert.ok(palettes.includes(palette));
  });
});
