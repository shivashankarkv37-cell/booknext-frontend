import axios from 'axios';
// Ready for your Spring Boot server later; mock data is used by the UI today.
const api=axios.create({baseURL:'http://localhost:8080/api'});
export const bookApi={getAll:()=>api.get('/books'),getById:id=>api.get(`/books/${id}`)};
export const authApi={login:data=>api.post('/auth/login',data),register:data=>api.post('/auth/register',data)};
export const orderApi={getAll:()=>api.get('/orders'),create:data=>api.post('/orders',data)};
export default api;
