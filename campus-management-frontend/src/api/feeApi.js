import axiosClient from "./axiosClient";

/*
 * Get all fees
 */
export const getFees = async () => {
    const response = await axiosClient.get(
        "/api/admin/fees"
    );

    return response.data;
};


/*
 * Get total fees
 */
export const getTotalFees = async () => {
    const response = await axiosClient.get(
        "/api/admin/fees/total"
    );

    return response.data;
};


/*
 * Search fees by keyword
 */
export const searchFees = async (keyword) => {
    const response = await axiosClient.get(
        "/api/admin/fees/search",
        {
            params: {
                keyword,
            },
        }
    );

    return response.data;
};


/*
 * Filter fees by status
 */
export const getFeesByStatus = async (status) => {
    const response = await axiosClient.get(
        "/api/admin/fees/filter",
        {
            params: {
                status,
            },
        }
    );

    return response.data;
};


/*
 * Get fee by ID
 */
export const getFeeById = async (id) => {
    const response = await axiosClient.get(
        `/api/admin/fees/${id}`
    );

    return response.data;
};


/*
 * Add new fee
 */
export const addFee = async (fee) => {
    const response = await axiosClient.post(
        "/api/admin/fees",
        fee
    );

    return response.data;
};


/*
 * Update fee
 */
export const updateFee = async (id, fee) => {
    const response = await axiosClient.put(
        `/api/admin/fees/${id}`,
        fee
    );

    return response.data;
};


/*
 * Delete fee
 */
export const deleteFee = async (id) => {
    const response = await axiosClient.delete(
        `/api/admin/fees/${id}`
    );

    return response.data;
};