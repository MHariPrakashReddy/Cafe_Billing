import api from "./api";


// Generate Bill
export const generateBill = async (bill) => {

    const response = await api.post(
        "/bills",
        bill
    );

    return response.data;

};


// Get all bills
export const getBills = async () => {

    const response = await api.get(
        "/bills"
    );

    return response.data;

};


// Get bill by id
export const getBillById = async (id) => {

    const response = await api.get(
        `/bills/${id}`
    );

    return response.data;

};