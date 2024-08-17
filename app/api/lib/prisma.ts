// lib/prisma.ts
import { PrismaClient } from "@prisma/client";
import { paginate } from "prisma-extension-pagination";

const prisma = new PrismaClient().$extends({
  model: {
    user: {
      paginate,
    },
    gallery: {
      paginate,
    },
    article: {
      paginate,
    },
    order: {
      paginate,
    },
    price: {
      paginate,
    },
    setting: {
      paginate,
    },
    contact: {
      paginate,
    },
  },
});
export { prisma };
