import { prisma } from "../lib/prisma";
import { NextApiRequest, NextApiResponse } from "next";
import { SHA256 as sha256 } from "crypto-js";
import { Prisma } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
// We hash the user entered password using crypto.js
export const hashPassword = (password: string) => {
  return sha256(password).toString();
};
export async function DELETE(req: NextApiRequest) {}
// function to create user in our database
export async function POST(req: NextApiRequest) {
  const session = await getServerSession();
  if (session) {
    let errors = [];
    const { name, email, password } = req.body;

    if (password.length < 6) {
      errors.push("password length should be more than 6 characters");
      return NextResponse.json({ errors }, { status: 400 });
    }
    try {
      const user = await prisma.user.create({
        data: { ...req.body, password: hashPassword(req.body.password) },
      });
      return NextResponse.json({ user }, { status: 201 });
    } catch (e) {
      if (e instanceof Prisma.PrismaClientKnownRequestError) {
        if (e.code === "P2002") {
          return NextResponse.json(
            { success: false, message: e.message },
            { status: 500 }
          );
        }
        return NextResponse.json(
          { success: false, message: e.message },
          { status: 500 }
        );
      }
    }
  } else {
    return NextResponse.json(
      {
        success: false,
        message: "دسترسی به این آدرس امکان پذیر نیست",
      },
      {
        status: 401,
      }
    );
  }
}

export async function GET(req: NextRequest) {
  const session = await getServerSession();
  if (session) {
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
      return NextResponse.json(
        { success: true, data: users, meta: meta },
        { status: 200 }
      );
    } catch (e: any) {
      return NextResponse.json(
        {
          success: false,
          message: "خطا در دریافت اطلاعات",
        },
        {
          status: 500,
        }
      );
    }
  } else {
    return NextResponse.json(
      {
        sucess: false,
        message: "دسترسی به این آدرس امکان پذیر نیست",
      },
      {
        status: 401,
      }
    );
  }
}
