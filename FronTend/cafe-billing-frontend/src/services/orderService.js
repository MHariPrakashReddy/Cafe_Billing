import api from "./api";

// Get all orders
export const getOrders = async () => {
    const response = await api.get("/order/all");
    return response.data;
};

// Get order by ID
export const getOrderById = async (id) => {
    const response = await api.get(`/order/${id}`);
    return response.data;
};

// Create new order
export const createOrder = async (order) => {
    const response = await api.post("/order/create", order);
    return response.data;
};

// Delete order
export const deleteOrder = async (id) => {
    const response = await api.delete(`/order/delete/${id}`);
    return response.data;
};