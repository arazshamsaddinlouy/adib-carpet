import sendRequest, { RequestMethods } from "../base";

export const removeFile = (fileName: string) => {
  return sendRequest("/upload", RequestMethods.DELETE, { filename: fileName });
};
