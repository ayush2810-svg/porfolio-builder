import axios from "axios";

export const API = axios.create({
    baseURL: "http://localhost:5000/api",
});
API.interceptors.request.use((req) => {
    const token = localStorage.getItem("portfolioToken");
    if(token){
        req.headers.Authorization = `Bearer ${token}`;
    }
    return req;
})
export default API;