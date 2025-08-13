import { apiClient } from './ApiClient';

class AuthService {
  constructor() {
    this.baseUrl = '/auth';
  }

  async login(email, password) {
    try {
      const response = await apiClient.post(`${this.baseUrl}/login`, {
        email: this.sanitizeInput(email),
        password
      });

      return response.data;
    } catch (error) {
      console.log('AuthService: Login error', error);
      throw this.handleError(error);
    }
  }

  async register(userData) {
    try {
      const sanitizedData = {
        name: this.sanitizeInput(userData.name),
        email: this.sanitizeInput(userData.email),
        password: userData.password
      };

      const response = await apiClient.post(`${this.baseUrl}/register`, sanitizedData);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async validateToken() {
    try {
      const response = await apiClient.post(`${this.baseUrl}/validate-token`);
      return response.data.valid;
    } catch (error) {
      return false;
    }
  }

  async refreshToken() {
    try {
      const response = await apiClient.post(`${this.baseUrl}/refresh-token`);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async logout() {
    try {
      await apiClient.post(`${this.baseUrl}/logout`);
    } catch (error) {
      console.error('Logout error:', error);
    }
  }


  sanitizeInput(input) {
    if (typeof input !== 'string') return input;

    return input
      .trim()
      .replace(/[<>]/g, '') // Remove potential XSS vectors
      .replace(/script/gi, '') // Remove script tags
      .slice(0, 255); // Limit length
  }


  handleError(error) {
    console.error('AuthService error:', error);
    if (error.response) {
      const { status, data } = error.response;

      // Handle validation errors
      if (data && data.errors && Array.isArray(data.errors)) {
        const errorMessages = data.errors.map(err => err.msg).join(', ');
        return new Error(errorMessages);
      }

      switch (status) {
        case 400:
          return new Error(data.message || 'Invalid request');
        case 401:
          return new Error('Invalid credentials');
        case 403:
          return new Error('Access denied');
        case 404:
          return new Error('Service not found');
        case 409:
          return new Error('User already exists');
        case 429:
          return new Error('Too many requests. Please try again later');
        case 500:
          return new Error('Server error. Please try again later');
        default:
          return new Error('An unexpected error occurred');
      }
    } else if (error.request) {
      return new Error('Network error. Please check your connection');
    } else {
      return new Error('Request failed');
    }
  }
}

export const authService = new AuthService();