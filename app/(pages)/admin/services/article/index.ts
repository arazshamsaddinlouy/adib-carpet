import sendRequest, { RequestMethods } from "../base";
import { Article } from "@prisma/client";

export const getArticles = (page: number) => {
  return sendRequest("/article", RequestMethods.GET, { page: page });
};

export const deleteArticle = (id: string) => {
  return sendRequest("/article", RequestMethods.DELETE, { id: id });
};

export const createArticle = (article: Article) => {
  return sendRequest("/article", RequestMethods.POST, { ...article });
};

export const updateArticle = (article: Article) => {
  return sendRequest("/article", RequestMethods.PATCH, { ...article });
};
