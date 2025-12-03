import axios from "axios";
import {getAccessToken} from "../utils/authStorage.js";

const httpClient = axios.create({
    baseURL: "http://localhost:8080/api/v1",
    timeout: 10000,
})

httpClient.interceptors.request.use((config) => {
    const token = getAccessToken();
    if (token) {
        config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
});

export default httpClient;