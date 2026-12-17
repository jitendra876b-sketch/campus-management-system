import axiosClient from "./axiosClient";

// Get all exams
export const getAllExams = async () => {
    const response = await axiosClient.get(
        "/api/admin/exams"
    );

    return response.data;
};


// Search exams
export const searchExams = async (keyword) => {
    const response = await axiosClient.get(
        "/api/admin/exams/search",
        {
            params: {
                keyword,
            },
        }
    );

    return response.data;
};


// Get exam by ID
export const getExamById = async (id) => {
    const response = await axiosClient.get(
        `/api/admin/exams/${id}`
    );

    return response.data;
};


// Create exam
export const createExam = async (exam) => {
    const response = await axiosClient.post(
        "/api/admin/exams",
        exam
    );

    return response.data;
};


// Update exam
export const updateExam = async (id, exam) => {
    const response = await axiosClient.put(
        `/api/admin/exams/${id}`,
        exam
    );

    return response.data;
};


// Delete exam
export const deleteExam = async (id) => {
    const response = await axiosClient.delete(
        `/api/admin/exams/${id}`
    );

    return response.data;
};