import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
    withCredentials: true, // #1 — Send httpOnly auth cookie on every request
});


// Fetch CSRF token once on load
const csrfCookie = document.cookie.split('; ')
    .find(row => row.startsWith('csrf_token='))
    ?.split('=')[1];

axios.defaults.headers.common['X-CSRF-Token'] = csrfCookie;
// ─── #10 — Attach CSRF token to every state-changing request ──
// The backend sets a readable 'csrf_token' cookie on each request.
// We read it here and send it as a header so the server can verify.
const getCsrfToken = () => {
    const match = document.cookie.split('; ').find(row => row.startsWith('csrf_token='));
    return match ? decodeURIComponent(match.split('=')[1]) : null;
};

api.interceptors.request.use((config) => {
    // Attach Bearer token (for API clients / OAuth fallback)
    const token = localStorage.getItem('givenchy_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    // Attach CSRF token on mutating requests
    const mutating = ['post', 'put', 'patch', 'delete'];
    if (mutating.includes(config.method?.toLowerCase())) {
        const csrfToken = getCsrfToken();
        if (csrfToken) {
            config.headers['X-CSRF-Token'] = csrfToken;
        }
    }

    return config;
});

// ─── Handle expired sessions ───────────────────────────────────
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // #1 — Clear localStorage (httpOnly cookie is cleared by server logout)
            localStorage.removeItem('givenchy_token');
            localStorage.removeItem('givenchy_user');
            window.location.reload();
        }
        return Promise.reject(error);
    }
);

export default api;