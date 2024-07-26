import sendRequest, { RequestMethods } from "../base";

export const getAdmins = (page: number) => {
  return sendRequest("/user", RequestMethods.GET, { page: 1 });
};
