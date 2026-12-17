import axiosClient from "./axiosClient";

export const getTeachers = async () => {
    const response = await axiosClient.get(
        "/api/admin/teachers"
    );

    return response.data;
};