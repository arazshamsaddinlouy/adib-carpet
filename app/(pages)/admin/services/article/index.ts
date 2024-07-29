import { User } from "next-auth";
import sendRequest, { RequestMethods } from "../base";

export const getArticles = (page: number) => {
  return sendRequest("/article", RequestMethods.GET, { page: page });
};

export const deleteArticle = (id: string) => {
  return sendRequest("/article", RequestMethods.DELETE, { id: id });
};

export const createArticle = (user: User) => {
  return sendRequest("/article", RequestMethods.POST, { ...user });
};

export const updateArticle = (user: User) => {
  return sendRequest("/article", RequestMethods.PATCH, { ...user });
};
