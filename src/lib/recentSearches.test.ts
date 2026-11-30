import { describe, expect, it } from 'vitest';
import { addRecent, removeRecent } from './recentSearches';

describe('addRecent', () => {
  it('puts the newest city first', () => {
    expect(addRecent(['Oslo'], 'Almaty')).toEqual(['Almaty', 'Oslo']);
  });

  it('does not add a duplicate, ignoring case', () => {
    expect(addRecent(['Oslo', 'Almaty'], 'almaty')).toEqual(['almaty', 'Oslo']);
  });

  it('keeps at most 5 cities', () => {
    const list = ['A', 'B', 'C', 'D', 'E'];
    expect(addRecent(list, 'F')).toEqual(['F', 'A', 'B', 'C', 'D']);
  });

  it('does not change the list it was given', () => {
    const list = ['Oslo'];
    addRecent(list, 'Almaty');
    expect(list).toEqual(['Oslo']);
  });
});

describe('removeRecent', () => {
  it('removes the city, ignoring case', () => {
    expect(removeRecent(['Almaty', 'Oslo'], 'almaty')).toEqual(['Oslo']);
  });

  it('leaves the list alone if the city is not there', () => {
    expect(removeRecent(['Oslo'], 'Kyoto')).toEqual(['Oslo']);
  });
});
