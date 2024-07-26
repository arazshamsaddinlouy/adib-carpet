import { prisma } from "../lib/prisma";
import { NextApiRequest, NextApiResponse } from "next";
import { SHA256 as sha256 } from "crypto-js";
import { Prisma } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

// We hash the user entered password using crypto.js
export const hashPassword = (password: string) => {
  return sha256(password).toString();
};
// function to create user in our database
export async function POST(req: NextApiRequest, res: NextApiResponse) {
  let errors = [];
  const { name, email, password } = req.body;

  if (password.length < 6) {
    errors.push("password length should be more than 6 characters");
    return res.status(400).json({ errors });
  }
  try {
    const user = await prisma.user.create({
      data: { ...req.body, password: hashPassword(req.body.password) },
    });
    return res.status(201).json({ user });
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError) {
      if (e.code === "P2002") {
        return res.status(400).json({ message: e.message });
      }
      return res.status(400).json({ message: e.message });
    }
  }
}

export async function GET(req: NextRequest) {
  try {
    const page = req.nextUrl.searchParams.get("page");

    let currentPage = 1;
    if (page && !isNaN(Number(page + ""))) {
      currentPage = Number(page);
    }
    const [users, meta] = await prisma.user
      .paginate({
        select: {
          id: true,
          name: true,
          email: true,
          createdAt: true,
          updatedAt: true,
          password: false,
          image: false,
        },
      })
      .withPages({
        limit: 10,
        page: currentPage,
        includePageCount: true,
      });
    return NextResponse.json({ status: 200, data: users, meta: meta });
  } catch (e: any) {
    throw new Error(e);
  }
}
