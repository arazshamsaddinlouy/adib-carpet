import { Contact } from "@prisma/client";
import sendRequest, { RequestMethods } from "../base";

export const getContacts = (page: number) => {
  return sendRequest("/contact", RequestMethods.GET, { page: page });
};

export const deleteContact = (id: string) => {
  return sendRequest("/contact", RequestMethods.DELETE, { id: id });
};

export const createContact = (price: Contact) => {
  return sendRequest("/contact", RequestMethods.POST, { ...price });
};

export const updateContact = (price: Contact) => {
  return sendRequest("/contact", RequestMethods.PATCH, { ...price });
};
