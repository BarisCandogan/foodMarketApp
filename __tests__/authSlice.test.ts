import authReducer, { login, logout } from '../src/store/Slices/Auth/authSlice';

describe('authSlice', () => {
  const initialState = {
    isAuthenticated: false,
    user: null,
  };

  it('should return the initial state', () => {
    expect(authReducer(undefined, { type: 'unknown' })).toEqual(initialState);
  });

  it('should handle login', () => {
    const user = { email: 'test@test.com', name: 'Test User' };
    const state = authReducer(initialState, login(user));

    expect(state.isAuthenticated).toBe(true);
    expect(state.user).toEqual(user);
  });

  it('should handle logout', () => {
    const loggedInState = {
      isAuthenticated: true,
      user: { email: 'test@test.com', name: 'Test User' },
    };
    const state = authReducer(loggedInState, logout());

    expect(state.isAuthenticated).toBe(false);
    expect(state.user).toBeNull();
  });

  it('should update user on new login', () => {
    const loggedInState = {
      isAuthenticated: true,
      user: { email: 'old@test.com', name: 'Old User' },
    };
    const newUser = { email: 'new@test.com', name: 'New User' };
    const state = authReducer(loggedInState, login(newUser));

    expect(state.isAuthenticated).toBe(true);
    expect(state.user).toEqual(newUser);
  });
});
