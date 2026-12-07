import { describe, expect, it } from 'vitest';
import reducer, {
  addToFavorites,
  deleteFromFavorites,
} from '../redux/favorites/favoritesSlice';
import { Movie } from '../redux/movies/movies.types';

const movie = (id: number) => ({ id }) as Movie;

describe('favoritesSlice', () => {
  it('adds a movie to favourites', () => {
    const state = reducer(undefined, addToFavorites(movie(1)));
    expect(state.favoriteItems.map(({ id }) => id)).toEqual([1]);
  });

  it('removes a movie by id', () => {
    const start = { favoriteItems: [movie(1), movie(2)] };
    const state = reducer(start, deleteFromFavorites(movie(1)));
    expect(state.favoriteItems.map(({ id }) => id)).toEqual([2]);
  });
});
