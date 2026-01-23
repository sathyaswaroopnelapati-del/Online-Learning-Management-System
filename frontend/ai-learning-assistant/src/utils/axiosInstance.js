import axios from "axios";
import { BASE_URL } from "./apiPaths";

const axiosInstance = axios.create({
    baseURL: BASE_URL,
    timeout: 80000,
    headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
    },
});

// Request Interceptor
axiosInstance.interceptors.request.use(
    (config) => {
        const accessToken = localStorage.getItem("token");
        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response Interceptor - FIXED VERSION
axiosInstance.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        console.error("Axios Error Details:");
        console.error("Full error:", error);
        
        if (error.response) {
            // Server responded with error status
            console.error("Response status:", error.response.status);
            console.error("Response data:", error.response.data);
            console.error("Response headers:", error.response.headers);
            
            // Create a better error object
            const errorMessage = error.response.data?.error || 
                                error.response.data?.message || 
                                `Request failed with status ${error.response.status}`;
            
            const enhancedError = new Error(errorMessage);
            enhancedError.response = error.response;
            enhancedError.status = error.response.status;
            enhancedError.data = error.response.data;
            
            return Promise.reject(enhancedError);
            
        } else if (error.code === "ECONNABORTED") {
            console.error("Request timeout. Please try again.");
            return Promise.reject(new Error("Request timeout. Please try again."));
            
        } else if (error.request) {
            // Request was made but no response received
            console.error("No response received. Network error?", error.request);
            return Promise.reject(new Error("No response from server. Please check your connection."));
            
        } else {
            // Something happened in setting up the request
            console.error("Request setup error:", error.message);
            return Promise.reject(error);
        }
    }
);

export default axiosInstance;