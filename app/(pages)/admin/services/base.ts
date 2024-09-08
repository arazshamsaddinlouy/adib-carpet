import axios from "axios";
export enum RequestMethods {
  DELETE = "delete",
  POST = "post",
  GET = "get",
  PUT = "put",
  PATCH = "patch",
}
export const objectToQueryString = (json: any): string => {
  let queryString = "";

  Object.keys(json).map((key, index) => {
    if (index === 0) {
      queryString += `${key}=`;
    } else {
      queryString += `&${key}=`;
    }

    if (Array.isArray(json[key])) {
      json[key].map((value: any, i: number, arr: any[]) => {
        if (i === arr.length - 1) {
          queryString += `${value}`;
        } else {
          queryString += `${value},`;
        }
      });
    } else {
      queryString += `${json[key]}`;
    }
  });
  return queryString;
};
export default function sendRequest(
  url: string,
  method?: RequestMethods,
  params?: any
) {
  if (method === RequestMethods.POST) {
    return axios.post(`${process.env.NEXT_PUBLIC_BASE_URL}${url}`, params);
  } else if (method === RequestMethods.PUT) {
    return axios.put(`${process.env.NEXT_PUBLIC_BASE_URL}${url}`, params);
  } else if (method === RequestMethods.PATCH) {
    return axios.patch(`${process.env.NEXT_PUBLIC_BASE_URL}${url}`, params);
  } else if (method === RequestMethods.DELETE) {
    return axios.delete(`${process.env.NEXT_PUBLIC_BASE_URL}${url}`, {
      data: params,
    });
  } else {
    return axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}${url}${
        params ? "?" + objectToQueryString(params) : ""
      }`
    );
  }
}
