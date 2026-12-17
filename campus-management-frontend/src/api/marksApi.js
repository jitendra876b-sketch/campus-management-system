import axiosClient from "./axiosClient";

/*
 * Get all marks
 */
export const getAllMarks = async () => {
    const response = await axiosClient.get(
        "/api/teacher/marks"
    );

    return response.data;
};


/*
 * Search marks by exam name
 */
export const searchMarks = async (keyword) => {
    const response = await axiosClient.get(
        "/api/teacher/marks/search",
        {
            params: {
                keyword,
            },
        }
    );

    return response.data;
};


/*
 * Add marks
 */
export const addMarks = async (marksData) => {
    const response = await axiosClient.post(
        "/api/teacher/marks",
        marksData
    );

    return response.data;
};


/*
 * Delete marks
 */
export const deleteMarks = async (id) => {
    const response = await axiosClient.delete(
        `/api/teacher/marks/${id}`
    );

    return response.data;
};