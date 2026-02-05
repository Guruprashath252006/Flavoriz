import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

export const setAuthToken = (getToken) => {
    api.interceptors.request.use(async (config) => {
        try {
            const token = await getToken();
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        } catch (error) {
            console.error('Error getting auth token:', error);
        }
        return config;
    });
};

export const recipeAPI = {
    getAll: (params = {}) => api.get('/api/recipes', { params }),
    getById: (id) => api.get(`/api/recipes/${id}`),
    getByUser: (userId) => api.get(`/api/recipes/user/${userId}`),
    create: (data) => api.post('/api/recipes', data),
    update: (id, data) => api.put(`/api/recipes/${id}`, data),
    delete: (id) => api.delete(`/api/recipes/${id}`),
    rate: (id, rating) => api.post(`/api/recipes/${id}/rate`, { rating })
};

export const favoritesAPI = {
    getAll: () => api.get('/api/favorites'),
    getIds: () => api.get('/api/favorites/ids'),
    add: (recipeId) => api.post(`/api/favorites/${recipeId}`),
    remove: (recipeId) => api.delete(`/api/favorites/${recipeId}`)
};

export const aiAPI = {
    searchByIngredients: (ingredients) => api.post('/api/ai/search-by-ingredients', { ingredients }),
    askAssistant: (message, recipeContext) => api.post('/api/ai/assistant', { message, recipeContext })
};

export default api;
