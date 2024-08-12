import sendRequest, { RequestMethods } from "../base";
import { Article } from "@prisma/client";

export const getGalleries = (page: number) => {
  return sendRequest("/gallery", RequestMethods.GET, { page: page });
};

export const deleteGallery = (id: string) => {
  return sendRequest("/gallery", RequestMethods.DELETE, { id: id });
};

export const createGallery = (article: Article) => {
  return sendRequest("/gallery", RequestMethods.POST, { ...article });
};

export const updateGallery = (article: Article) => {
  return sendRequest("/gallery", RequestMethods.PATCH, { ...article });
};
