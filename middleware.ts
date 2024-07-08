export { default } from "next-auth/middleware";

export const config = {
  matcher: [
    "/admin",
    "/admin/orders",
    "/admin/articles",
    "/admin/galleries",
    "/admin/users",
  ],
};
