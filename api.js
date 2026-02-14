const API_URL = 'https://YOUR-RENDER-APP-NAME.onrender.com/api';

const apiFetch = async (endpoint, method = 'GET', body = null) => {
    const token = localStorage.getItem('token');
    const headers = {
        'Content-Type': 'application/json'
    };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const config = { method, headers };
    if (body) config.body = JSON.stringify(body);

    try {
        const response = await fetch(`${API_URL}${endpoint}`, config);
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || data.error || 'API Error');
        return data;
    } catch (error) {
        console.error(error);
        alert(error.message);
        throw error;
    }
};