import { Price } from "@prisma/client";
import sendRequest, { RequestMethods } from "../base";

export const getPrices = (page: number) => {
  return sendRequest("/price", RequestMethods.GET, { page: page });
};

export const deletePrice = (id: string) => {
  return sendRequest("/price", RequestMethods.DELETE, { id: id });
};

export const createPrice = (price: Price) => {
  return sendRequest("/price", RequestMethods.POST, { ...price });
};

export const updatePrice = (price: Price) => {
  return sendRequest("/price", RequestMethods.PATCH, { ...price });
};
