import api from "./api";

export const getUsers = async () => {
  const response = await api.get("/user/get");
  return response.data;
};

export const addUser = async (user) => {
  const response = await api.post("/user/signup", user);
  return response.data;
};

export const updateUser = async (id, user) => {
  const response = await api.put(`/user/update/${id}`, user);
  return response.data;
};

export const deleteUser = async (id) => {
  await api.delete(`/user/delete/${id}`);
};