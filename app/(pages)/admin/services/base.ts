import axios from "axios";
export enum RequestMethods {
  DELETE = "delete",
  POST = "post",
  GET = "get",
  PUT = "put",
  PATCH = "patch",
}
export const objectToQueryString = (queryParameters: any) => {
  return queryParameters
    ? Object.entries(queryParameters).reduce(
        (queryString, [key, val], index) => {
          const symbol = queryString.length === 0 ? "?" : "&";
          queryString +=
            typeof val === "string" ? `${symbol}${key}=${val}` : "";
          return queryString;
        },
        ""
      )
    : "";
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
        params ? objectToQueryString(params) : ""
      }`
    );
  }
}
