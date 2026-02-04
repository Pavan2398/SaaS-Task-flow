import api from '../../api/axios';

const signup = async (userData) => {
    const response = await api.post('/auth/signup', userData);
    if (response.data) {
        localStorage.setItem('user', JSON.stringify(response.data));
        localStorage.setItem('token', response.data.accessToken);
    }
    return response.data;
};

const login = async (userData) => {
    const response = await api.post('/auth/login', userData);
    if (response.data) {
        localStorage.setItem('user', JSON.stringify(response.data));
        localStorage.setItem('token', response.data.accessToken);
    }
    return response.data;
};

const logout = async () => {
    await api.post('/auth/logout');
    localStorage.removeItem('user');
    localStorage.removeItem('token');
};

const authService = {
    signup,
    login,
    logout,
};

export default authService;
