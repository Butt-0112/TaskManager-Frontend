import axios from 'axios';

let unauthorizedCallback: (() => void) | null = null

export const setUnauthorizedCallback = (cb: () => void) => {
  unauthorizedCallback = cb
}
const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
  withXSRFToken: true,
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
  },
  xsrfCookieName: 'XSRF-TOKEN',
  xsrfHeaderName: 'X-XSRF-TOKEN',
});

// ─── Helper — reads and decodes the XSRF cookie ───────────────────────────────
const getXsrfToken = (): string | null => {
  const raw = document.cookie
    .split('; ')
    .find(row => row.startsWith('XSRF-TOKEN='))
    ?.split('=')[1];
  return raw ? decodeURIComponent(raw) : null;
};

// ─── Request interceptor — attach decoded XSRF token ─────────────────────────
apiClient.interceptors.request.use((config) => {
  const token = getXsrfToken();
  if (token) {
    config.headers['X-XSRF-TOKEN'] = token;
  }
  return config;
});

// ─── Response interceptor ─────────────────────────────────────────────────────
let isRefreshingCsrf = false; // prevent infinite retry loops

apiClient.interceptors.response.use(
  (response) => response,

  async (error) => {
    const status = error.response?.status;
    const originalRequest = error.config;

    if (status === 419 && !isRefreshingCsrf) {
      isRefreshingCsrf = true;

      try {
        // re-fetch the csrf cookie — this resets the session token
        await apiClient.get('/sanctum/csrf-cookie');

        // grab the freshly set token
        const newToken = getXsrfToken();
        if (newToken) {
          originalRequest.headers['X-XSRF-TOKEN'] = newToken;
        }

        return apiClient(originalRequest); // retry the original request once
      } catch (retryError) {
        return Promise.reject(retryError);
      } finally {
        isRefreshingCsrf = false;
      }
    }

    if (status === 401) {
      if (unauthorizedCallback) unauthorizedCallback()

    }
    if (status >= 500) console.error('Server error', error.response?.data);

    return Promise.reject(error);
  }
);

export default apiClient;