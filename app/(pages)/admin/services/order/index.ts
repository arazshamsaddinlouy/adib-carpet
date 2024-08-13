import sendRequest, { RequestMethods } from "../base";
import { Order } from "@prisma/client";

export const submitOrder = (order: Order) => {
  return sendRequest("/order", RequestMethods.POST, { ...order });
};
export const getOrders = (page: number) => {
  return sendRequest("/order", RequestMethods.GET, { page: page });
};

export const deleteOrders = (id: string) => {
  return sendRequest("/order", RequestMethods.DELETE, { id: id });
};
