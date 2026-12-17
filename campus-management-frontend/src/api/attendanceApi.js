import axiosClient from "./axiosClient";

export const getAttendanceByDate = async (date) => {
    const response = await axiosClient.get(
        "/api/teacher/attendance/search",
        {
            params: {
                date,
            },
        }
    );

    return response.data;
};