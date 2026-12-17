import axiosClient from "./axiosClient";

/*
 * Get students with pagination
 */
export const getStudents = async ({
                                      page = 0,
                                      size = 10,
                                      sortBy = "id",
                                      direction = "asc",
                                  } = {}) => {

    const response = await axiosClient.get(
        "/api/admin/students",
        {
            params: {
                page,
                size,
                sortBy,
                direction,
            },
        }
    );

    return response.data;
};


/*
 * Search students
 */
export const searchStudents = async (keyword) => {

    const response = await axiosClient.get(
        "/api/admin/students/search",
        {
            params: {
                keyword,
            },
        }
    );

    return response.data;
};


/*
 * Filter students by department
 */
export const getStudentsByDepartment = async (
    department
) => {

    const response = await axiosClient.get(
        "/api/admin/students/filter/department",
        {
            params: {
                department,
            },
        }
    );

    return response.data;
};


/*
 * Filter students by semester
 */
export const getStudentsBySemester = async (
    semester
) => {

    const response = await axiosClient.get(
        "/api/admin/students/filter/semester",
        {
            params: {
                semester,
            },
        }
    );

    return response.data;
};


/*
 * Filter by department + semester
 */
export const getStudentsByDepartmentAndSemester = async (
    department,
    semester
) => {

    const response = await axiosClient.get(
        "/api/admin/students/filter",
        {
            params: {
                department,
                semester,
            },
        }
    );

    return response.data;
};


/*
 * Get student by ID
 */
export const getStudentById = async (id) => {

    const response = await axiosClient.get(
        `/api/admin/students/${id}`
    );

    return response.data;
};


/*
 * Add student
 */
export const addStudent = async (student) => {

    const response = await axiosClient.post(
        "/api/admin/students",
        student
    );

    return response.data;
};


/*
 * Update student
 */
export const updateStudent = async (
    id,
    student
) => {

    const response = await axiosClient.put(
        `/api/admin/students/${id}`,
        student
    );

    return response.data;
};


/*
 * Delete student
 */
export const deleteStudent = async (id) => {

    const response = await axiosClient.delete(
        `/api/admin/students/${id}`
    );

    return response.data;
};