import React from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';

// Firebase talks to the network on startup; the routing tests only need the auth listener.
vi.mock('./firebase/firebase.utils', () => ({
  onAuthStateChangedListener: () => () => {},
  onDocumentSnapshot: vi.fn(),
  createUserProfileDocument: vi.fn(),
  signInWithGoogle: vi.fn(),
  signInWithEmail: vi.fn(),
  createUserWithEmail: vi.fn(),
  signOutUser: vi.fn()
}));

import { store } from './redux/store';
import App from './App';

const renderAt = path =>
  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    </Provider>
  );

describe('App', () => {
  afterEach(cleanup);

  it('renders the home page with the token search', () => {
    renderAt('/');
    expect(screen.getByPlaceholderText('Search for a token')).toBeTruthy();
  });

  it('renders the asset page with the route parameter', () => {
    globalThis.fetch = vi.fn(() => new Promise(() => {}));
    renderAt('/bitcoin');
    expect(screen.getByRole('heading', { level: 1, name: 'bitcoin' })).toBeTruthy();
  });

  it('routes /signin to the sign-in page, not the asset page', () => {
    renderAt('/signin');
    expect(screen.getByText('I already have an account')).toBeTruthy();
  });
});
