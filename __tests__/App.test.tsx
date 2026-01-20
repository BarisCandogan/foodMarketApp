import authReducer, { login, logout } from '../src/store/Slices/Auth/authSlice';

describe('App', () => {
  it('authSlice should be defined', () => {
    expect(authReducer).toBeDefined();
    expect(login).toBeDefined();
    expect(logout).toBeDefined();
  });
});
