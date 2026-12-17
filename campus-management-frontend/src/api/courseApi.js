import axiosClient from "./axiosClient";

// ================= GET ALL COURSES =================

export const getAllCourses = async () => {
    const response = await axiosClient.get(
        "/api/admin/courses"
    );

    return response.data;
};


// Alias for existing Dashboard.jsx code
export const getCourses = getAllCourses;


// ================= SEARCH COURSES =================

export const searchCourses = async (keyword) => {
    const response = await axiosClient.get(
        "/api/admin/courses/search",
        {
            params: {
                keyword,
            },
        }
    );

    return response.data;
};


// ================= GET COURSE BY ID =================

export const getCourseById = async (id) => {
    const response = await axiosClient.get(
        `/api/admin/courses/${id}`
    );

    return response.data;
};


// ================= ADD COURSE =================

export const addCourse = async (course) => {
    const response = await axiosClient.post(
        "/api/admin/courses",
        course
    );

    return response.data;
};


// ================= UPDATE COURSE =================

export const updateCourse = async (id, course) => {
    const response = await axiosClient.put(
        `/api/admin/courses/${id}`,
        course
    );

    return response.data;
};


// ================= DELETE COURSE =================

export const deleteCourse = async (id) => {
    const response = await axiosClient.delete(
        `/api/admin/courses/${id}`
    );

    return response.data;
};