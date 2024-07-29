import { prisma } from "../lib/prisma";
import * as Yup from "yup";
import { SHA256 as sha256 } from "crypto-js";
import { Prisma } from "@prisma/client";
import bcrypt from "bcrypt";
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
// We hash the user entered password using crypto.js
export const hashPassword = (password: string) => {
  return sha256(password).toString();
};
export async function DELETE(req: NextRequest) {
  const body = await req.json();
  const errors = [];
  if (body.id !== "1") {
    const validationSchema = Yup.object().shape({
      id: Yup.string().required("کلید اجباری است").min(3, "کلید صحیح نمیباشد"),
    });
    try {
      await validationSchema.validate(body);
    } catch (e: any) {
      return NextResponse.json({ message: e.message }, { status: 400 });
    }
    if (!body.id) {
      errors.push("شناسه اجباری است.");
      return NextResponse.json({ errors }, { status: 400 });
    }
  }
  if (body.id === "1") {
    errors.push("این کاربر پاک شدنی نیست");
    return NextResponse.json({ errors }, { status: 400 });
  }

  const deleteUsers = await prisma.user.deleteMany({
    where: { id: body.id },
  });
  return NextResponse.json({ deleteUsers }, { status: 200 });
}
// function to create user in our database
export async function POST(req: NextRequest) {
  const session = await getServerSession();
  if (session) {
    let errors = [];
    const body = await req.json();
    const validationSchema = Yup.object().shape({
      name: Yup.string()
        .trim()
        .required("نام اجباری است")
        .matches(/@"^([\u0600-\u06FF]+\s?)+$"/, "نام صحیح نمیباشد"),
      password: Yup.string()
        .trim()
        .matches(/^[a-zA-Z0-9_]{6,22}$/i, "رمز عبور صحیح نمیباشد")
        .min(6, "رمز عبور باید حداقل ۶ کاراکتر باشد")
        .max(22, "رمز عبور حداکثر ۲۲ کاراکتر است")
        .required("رمز عبور اجباری است"),
      email: Yup.string().email("ایمیل صحیح نیست").required("ایمیل اجباری است"),
    });
    try {
      await validationSchema.validate(body);
    } catch (e: any) {
      return NextResponse.json({ message: e.message }, { status: 400 });
    }
    try {
      const userExists = await prisma.user.findFirstOrThrow({
        where: { email: body.email },
      });
      if (userExists) {
        errors.push("کاربری با این ایمیل موجود است.");
        return NextResponse.json({ errors }, { status: 400 });
      }
    } catch (e: any) {}
    try {
      const user = await prisma.user.create({
        data: { ...body, password: bcrypt.hashSync(body.password, 10) },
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
export async function PATCH(req: NextRequest) {
  const session = await getServerSession();
  if (session) {
    let errors = [];
    const body = await req.json();
    const schema: any = {
      id: Yup.string().trim().required("کلید اجباری است"),
      name: Yup.string()
        .trim()
        .required("نام اجباری است")
        .matches(/@"^([\u0600-\u06FF]+\s?)+$"/, "نام صحیح نمیباشد"),
      email: Yup.string().email("ایمیل صحیح نیست").required("ایمیل اجباری است"),
    };
    if (body.password && body.password.length > 0) {
      schema.password = Yup.string()
        .trim()
        .matches(/^[a-zA-Z0-9_]{6,22}$/i, "رمز عبور صحیح نمیباشد")
        .min(6, "رمز عبور باید حداقل ۶ کاراکتر باشد")
        .max(22, "رمز عبور حداکثر ۲۲ کاراکتر است");
    }
    const validationSchema = Yup.object().shape({
      ...schema,
    });
    try {
      await validationSchema.validate(body);
    } catch (e: any) {
      return NextResponse.json({ message: e.message }, { status: 400 });
    }
    try {
      const userExists = await prisma.user.findFirstOrThrow({
        where: { email: body.email },
      });
      if (!userExists) {
        errors.push("کاربر موجود نیست.");
        return NextResponse.json({ errors }, { status: 400 });
      } else {
        if (userExists.id !== body.id) {
          errors.push("ایمیل قبلا ثبت شده است");
          return NextResponse.json({ errors }, { status: 400 });
        }
      }
    } catch (e: any) {}
    try {
      if (body.password) {
        const user = await prisma.user.updateMany({
          where: { id: body.id },
          data: { ...body, password: bcrypt.hashSync(body.password, 10) },
        });

        return NextResponse.json({ user }, { status: 201 });
      } else {
        const name = body.name;
        const email = body.email;

        const user = await prisma.user.updateMany({
          where: { id: body.id },
          data: {
            email: email,
            name: name,
          },
        });
        return NextResponse.json({ user }, { status: 201 });
      }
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
