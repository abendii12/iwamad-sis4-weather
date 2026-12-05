import { describe, expect, it } from 'vitest';
import { describeWeather } from './describeWeather';

describe('describeWeather', () => {
  it('turns 0 into Clear', () => {
    expect(describeWeather(0)).toBe('Clear');
  });

  it('covers both ends of a range', () => {
    expect(describeWeather(61)).toBe('Rain');
    expect(describeWeather(82)).toBe('Rain');
    expect(describeWeather(95)).toBe('Thunderstorm');
    expect(describeWeather(99)).toBe('Thunderstorm');
  });

  it('knows the single codes', () => {
    expect(describeWeather(48)).toBe('Fog');
    expect(describeWeather(86)).toBe('Snow');
  });

  it('returns Unknown for anything else', () => {
    expect(describeWeather(4)).toBe('Unknown');
    expect(describeWeather(100)).toBe('Unknown');
  });
});
