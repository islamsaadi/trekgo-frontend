import Cookies from 'js-cookie';

export class AuthManager {
  constructor() {
    this.token = null;
    this.user = null;
  }

  setAuth(token, user) {
    this.token = token;
    this.user = user;
    Cookies.set('token', token, { expires: 7, secure: true, sameSite: 'strict' });
    localStorage.setItem('user', JSON.stringify(user));
  }

  clearAuth() {
    this.token = null;
    this.user = null;
    Cookies.remove('token');
    localStorage.removeItem('user');
  }

  getToken() {
    return this.token || Cookies.get('token');
  }

  getUser() {
    if (this.user) return this.user;
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  }

  isAuthenticated() {
    return !!this.getToken();
  }
}
