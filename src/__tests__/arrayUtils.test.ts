import { describe, expect, it } from 'vitest';
import { updateUniqueMovies } from '../utils/arrayUtils';
import { Movie } from '../types/types';

const movie = (id: number) => ({ id, title: `Movie ${id}` }) as Movie;

describe('updateUniqueMovies', () => {
  it('appends the next page after the loaded movies', () => {
    const result = updateUniqueMovies(
      [movie(3), movie(4)],
      [movie(1), movie(2)]
    );
    expect(result.map(({ id }) => id)).toEqual([1, 2, 3, 4]);
  });

  it('skips movies that are already loaded', () => {
    const result = updateUniqueMovies(
      [movie(2), movie(3)],
      [movie(1), movie(2)]
    );
    expect(result.map(({ id }) => id)).toEqual([1, 2, 3]);
  });

  it('does not mutate the previous list', () => {
    const prev = [movie(1)];
    updateUniqueMovies([movie(2)], prev);
    expect(prev).toHaveLength(1);
  });
});
