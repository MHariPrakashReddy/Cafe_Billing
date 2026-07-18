import api from "./api";

export const login = async (loginData) => {

    const response = await api.post(
        "/user/login",
        loginData
    );

    return response.data;

};