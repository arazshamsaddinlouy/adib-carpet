import { Setting } from "@prisma/client";
import sendRequest, { RequestMethods } from "../base";

export const getSettings = (page: number) => {
  return sendRequest("/settings", RequestMethods.GET, { page: page });
};

export const deleteSetting = (id: string) => {
  return sendRequest("/settings", RequestMethods.DELETE, { id: id });
};

export const createSetting = (setting: Setting) => {
  return sendRequest("/settings", RequestMethods.POST, { ...setting });
};

export const updateSetting = (setting: Setting) => {
  return sendRequest("/settings", RequestMethods.PATCH, { ...setting });
};
