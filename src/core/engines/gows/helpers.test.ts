import { isMutedUntil } from '@waha/core/engines/gows/helpers';

describe('isMutedUntil', () => {
  const now = 1_798_145_118_000;

  it.each([
    [undefined, undefined],
    [0, false],
    [-1, true],
    [1_798_145_117, false],
    [1_798_145_119, true],
  ])('%s => %s', (mutedUntil, expected) => {
    expect(isMutedUntil(mutedUntil, now)).toBe(expected);
  });
});
