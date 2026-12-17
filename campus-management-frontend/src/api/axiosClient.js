import axios from "axios";

const axiosClient = axios.create({
    baseURL: "http://localhost:8080",
    headers: {
        "Content-Type": "application/json",
    },
});

/*
 * Attach JWT token to protected requests.
 */
axiosClient.interceptors.request.use(
    (config) => {
        const token =
            localStorage.getItem("token") ||
            sessionStorage.getItem("token");

        console.log(
            "API Request:",
            config.method?.toUpperCase(),
            config.url
        );

        console.log(
            "JWT Token Found:",
            token ? "YES" : "NO"
        );

        if (token) {
            config.headers = config.headers || {};

            config.headers.Authorization =
                `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

/*
 * Handle API errors.
 *
 * IMPORTANT:
 * Do not automatically delete the token here.
 * This allows us to see the real backend error
 * without destroying the login session.
 */
axiosClient.interceptors.response.use(
    (response) => response,

    (error) => {
        console.error(
            "API Error:",
            error?.response?.status,
            error?.response?.data
        );

        return Promise.reject(error);
    }
);

export default axiosClient;