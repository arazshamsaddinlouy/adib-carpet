import { Setting } from "@prisma/client";
import sendRequest, { RequestMethods } from "../base";

export const getSettings = (page: number) => {
  return sendRequest("/setting", RequestMethods.GET, { page: 1 });
};

export const deleteSetting = (id: string) => {
  return sendRequest("/setting", RequestMethods.DELETE, { id: id });
};

export const createSetting = (setting: Setting) => {
  return sendRequest("/setting", RequestMethods.POST, { ...setting });
};

export const updateSetting = (setting: Setting) => {
  return sendRequest("/setting", RequestMethods.PATCH, { ...setting });
};
