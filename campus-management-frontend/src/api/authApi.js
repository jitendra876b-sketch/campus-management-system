import axiosClient from "./axiosClient";


export const loginUser = async (
    username,
    password
) => {

    const response =
        await axiosClient.post(
            "/api/auth/login",
            {
                username,
                password,
            }
        );

    return response.data;
};


export const registerUser = async (
    data
) => {

    const response =
        await axiosClient.post(
            "/api/auth/register",
            data
        );

    return response.data;
};