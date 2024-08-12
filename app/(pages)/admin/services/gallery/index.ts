import sendRequest, { RequestMethods } from "../base";
import { Article, Gallery } from "@prisma/client";

export const getGalleries = (page: number) => {
  return sendRequest("/gallery", RequestMethods.GET, { page: page });
};

export const deleteGallery = (id: string) => {
  return sendRequest("/gallery", RequestMethods.DELETE, { id: id });
};

export const createGallery = (article: Gallery) => {
  return sendRequest("/gallery", RequestMethods.POST, { ...article });
};

export const updateGallery = (article: Gallery) => {
  return sendRequest("/gallery", RequestMethods.PATCH, { ...article });
};
