import axios from "axios";

const api = axios.create({baseURL:"http://localhost:5000/api"},);          /* the baseURL is fixed into api */

api.interceptors.request.use((config) => {                             /* when the api request sent from browser it is paused here */
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;              /* the bearer token is attaced here with the API requests */
    }
    return config;                                                     /* the configured data sent back to backend */
});

export default api;