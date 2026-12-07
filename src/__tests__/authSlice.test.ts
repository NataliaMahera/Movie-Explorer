import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('react-toastify', () => ({
  toast: { success: vi.fn(), error: vi.fn(), info: vi.fn() },
}));

import reducer, { login, logout, signup } from '../redux/auth/authSlice';

const user = { username: 'nat', email: 'nat@example.com', password: 'secret1' };

beforeEach(() => {
  const store = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => store.set(key, value),
  });
});

describe('authSlice', () => {
  it('signs up a new user and logs them in', () => {
    const state = reducer(undefined, signup(user));
    expect(state).toEqual({ user, isLoggedIn: true });
  });

  it('refuses a second sign-up with the same email', () => {
    reducer(undefined, signup(user));
    const state = reducer(undefined, signup({ ...user, username: 'other' }));
    expect(state.isLoggedIn).toBe(false);
  });

  it('logs in only with matching credentials', () => {
    reducer(undefined, signup(user));
    expect(reducer(undefined, login(user)).isLoggedIn).toBe(true);
    expect(
      reducer(undefined, login({ ...user, password: 'wrong' })).isLoggedIn
    ).toBe(false);
  });

  it('clears the session on logout', () => {
    const state = reducer({ user, isLoggedIn: true }, logout());
    expect(state).toEqual({ user: null, isLoggedIn: false });
  });
});
