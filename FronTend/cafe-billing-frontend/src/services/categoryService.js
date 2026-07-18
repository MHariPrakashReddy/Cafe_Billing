import api from "./api";

export const getCategories = async () => {

    const response = await api.get("/category/all");

    return response.data;

};

export const addCategory = async (category) => {

    const response = await api.post(
        "/category/add?role=ADMIN",
        category
    );

    return response.data;

};

export const updateCategory = async (id, category) => {

    const response = await api.put(
        `/category/update/${id}?role=ADMIN`,
        category
    );

    return response.data;

};

export const deleteCategory = async (id) => {

    await api.delete(
        `/category/delete/${id}?role=ADMIN`
    );

};