import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

API.interceptors.request.use((req) => {
    const token = localStorage.getItem('token');
    if (token) {
        req.headers.Authorization = `Bearer ${token}`;
    }
    return req;
});

export const authAPI = {
    login: (formData) => API.post('/auth/login', formData),
    register: (formData) => API.post('/auth/register', formData),
};

export const examAPI = {
    getExams: () => API.get('/exams'),
    getExam: (id) => API.get(`/exams/${id}`),
};

export const resultAPI = {
    submitExam: (data) => API.post('/results', data),
    getResults: () => API.get('/results'),
};

export default API;
