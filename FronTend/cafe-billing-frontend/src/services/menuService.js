import api from "./api";

export const getMenuItems = async () => {
    const response = await api.get("/menu/all");
    return response.data;
};

export const searchMenuItems = async (name) => {
    const response = await api.get(`/menu/search?name=${name}`);
    return response.data;
};

export const addMenuItem = async (item) => {
    const response = await api.post(
        "/menu/add?role=ADMIN",
        item
    );

    return response.data;
};

export const updateMenuItem = async (id, item) => {
    const response = await api.put(
        `/menu/update/${id}?role=ADMIN`,
        item
    );

    return response.data;
};

export const deleteMenuItem = async (id) => {
    await api.delete(`/menu/delete/${id}?role=ADMIN`);
};