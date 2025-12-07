//import { describe, it, expect } from 'vitest';
import { sum } from '../src/sum';

describe('sum()', () => {
  it('adds up a list of numbers', () => {
    expect(sum([1, 2, 3])).toBe(6);
  });

  it('returns 0 for an empty array', () => {
    expect(sum([])).toBe(0);
  });

  it('handles negative numbers', () => {
    expect(sum([-2, 5, -3])).toBe(0);
  });

  it('handles a single number', () => {
    expect(sum([10])).toBe(10);
  });
});
