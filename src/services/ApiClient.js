import axios from 'axios';
import Cookies from 'js-cookie';

class ApiClient {
  constructor() {
    this.client = axios.create({
      baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5005/api',
      timeout: 60000,
      withCredentials: true,
      headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'XMLHttpRequest'
      }
    });

    this.setupInterceptors();
    this.csrfToken = null;
  }

  setupInterceptors() {
    // Request interceptor
    this.client.interceptors.request.use(
      (config) => {
        // Add CSRF token
        if (this.csrfToken) {
          config.headers['X-CSRF-Token'] = this.csrfToken;
        }

        // Add JWT token
        const token = Cookies.get('token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }

        // Add request timestamp for replay attack prevention
        config.headers['X-Timestamp'] = Date.now().toString();

        // Sanitize request data
        if (config.data) {
          config.data = this.sanitizeRequestData(config.data);
        }

        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor
    this.client.interceptors.response.use(
      (response) => {
        // Extract and store CSRF token
        const csrfToken = response.headers['x-csrf-token'];
        if (csrfToken) {
          this.csrfToken = csrfToken;
        }

        // Validate response structure
        if (response.data && typeof response.data === 'object') {
          response.data = this.sanitizeResponseData(response.data);
        }

        return response;
      },
      async (error) => {
        const originalRequest = error.config;

        // Don't try to refresh tokens for login/register requests
        const isAuthRequest = originalRequest.url?.includes('/auth/login') || 
                             originalRequest.url?.includes('/auth/register');

        // Handle 401 errors (token expired) - but not for auth requests
        if (error.response?.status === 401 && !originalRequest._retry && !isAuthRequest) {
          originalRequest._retry = true;

          try {
            await this.refreshToken();
            return this.client(originalRequest);
          } catch (refreshError) {
            this.handleAuthFailure();
            return Promise.reject(refreshError);
          }
        }

        // Handle 403 errors (CSRF token invalid) - but not for auth requests
        if (error.response?.status === 403 && error.response.data?.code === 'INVALID_CSRF' && !isAuthRequest) {
          try {
            await this.refreshCSRFToken();
            return this.client(originalRequest);
          } catch (csrfError) {
            return Promise.reject(csrfError);
          }
        }

        return Promise.reject(error);
      }
    );
  }

  async refreshToken() {
    try {
      const response = await axios.post(
        `${this.client.defaults.baseURL}/auth/refresh`,
        {},
        { withCredentials: true }
      );

      const { token } = response.data;
      Cookies.set('token', token, { expires: 7, secure: true, sameSite: 'strict' });

      return token;
    } catch (error) {
      throw new Error('Token refresh failed');
    }
  }

  async refreshCSRFToken() {
    try {
      const response = await axios.get(
        `${this.client.defaults.baseURL}/auth/csrf`,
        { withCredentials: true }
      );

      this.csrfToken = response.data.csrfToken;
      return this.csrfToken;
    } catch (error) {
      throw new Error('CSRF token refresh failed');
    }
  }


  handleAuthFailure() {
    Cookies.remove('token');
    localStorage.removeItem('user');
    // Don't automatically redirect - let the components handle it
    // This prevents immediate page refresh during login attempts
    console.log('Auth failure handled - tokens cleared');
  }

  sanitizeRequestData(data) {
    if (typeof data !== 'object' || data === null) {
      return data;
    }

    const sanitized = {};

    for (const [key, value] of Object.entries(data)) {
      if (typeof value === 'string') {
        sanitized[key] = this.sanitizeString(value);
      } else if (Array.isArray(value)) {
        sanitized[key] = value.map(item =>
          typeof item === 'string' ? this.sanitizeString(item) : item
        );
      } else if (typeof value === 'object' && value !== null) {
        sanitized[key] = this.sanitizeRequestData(value);
      } else {
        sanitized[key] = value;
      }
    }

    return sanitized;
  }

  sanitizeResponseData(data) {
    if (typeof data !== 'object' || data === null) {
      return data;
    }

    const sanitized = {};

    for (const [key, value] of Object.entries(data)) {
      if (typeof value === 'string') {
        sanitized[key] = this.validateAndSanitizeString(value);
      } else if (Array.isArray(value)) {
        sanitized[key] = value.map(item =>
          typeof item === 'object' ? this.sanitizeResponseData(item) : item
        );
      } else if (typeof value === 'object' && value !== null) {
        sanitized[key] = this.sanitizeResponseData(value);
      } else {
        sanitized[key] = value;
      }
    }

    return sanitized;
  }

  sanitizeString(str) {
    if (typeof str !== 'string') return str;

    return str
      .trim()
      .replace(/[<>]/g, '') // Remove potential XSS vectors
      .replace(/javascript:/gi, '') // Remove javascript: protocol
      .replace(/on\w+=/gi, '') // Remove event handlers
      .slice(0, 10000); // Limit length
  }

  validateAndSanitizeString(str) {
    if (typeof str !== 'string') return str;

    // Basic validation for response strings
    return str.replace(/[<>]/g, '');
  }

  // HTTP Methods
  async get(url, config = {}) {
    return this.client.get(url, config);
  }

  async post(url, data = {}, config = {}) {
    return this.client.post(url, data, config);
  }

  async put(url, data = {}, config = {}) {
    return this.client.put(url, data, config);
  }

  async delete(url, config = {}) {
    return this.client.delete(url, config);
  }

}

export const apiClient = new ApiClient();