import { User } from "next-auth";
import sendRequest, { RequestMethods } from "../base";

export const getAdmins = (page: number) => {
  return sendRequest("/user", RequestMethods.GET, { page: page });
};

export const deleteUser = (id: string) => {
  return sendRequest("/user", RequestMethods.DELETE, { id: id });
};

export const createAdmins = (user: User) => {
  return sendRequest("/user", RequestMethods.POST, { ...user });
};

export const updateAdmins = (user: User) => {
  return sendRequest("/user", RequestMethods.PATCH, { ...user });
};
