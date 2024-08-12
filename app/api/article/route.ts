import { prisma } from "../lib/prisma";
import * as Yup from "yup";
import { SHA256 as sha256 } from "crypto-js";
import { Prisma } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import path from "path";
import { unlink } from "fs/promises";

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

  const article = await prisma.article.findUnique({
    where: {
      id: body.id,
    },
  });
  if (!article) {
    errors.push("مقاله یافت نشد");
    return NextResponse.json({ errors }, { status: 400 });
  }
  try {
    unlink(path.join(process.cwd(), "public/uploads/" + article.image));
  } catch (e) {}
  const deleteArticles = await prisma.article.deleteMany({
    where: { id: body.id },
  });
  return NextResponse.json({ deleteArticles }, { status: 200 });
}
// function to create user in our database
export async function POST(req: NextRequest) {
  const session = await getServerSession();
  if (session) {
    const body = await req.json();
    const validationSchema = Yup.object().shape({
      title: Yup.string()
        .trim()
        .required("عنوان اجباری است")
        .min(3, "حداقل کاراکتر عنوان ۳ میباشد")
        .max(60, "حداکثر کاراکتر عنوان ۶۰ میباشد.")
        .matches(/^[\u0600-\u06FFa-zA-Z0-9\s]{3,60}$/i, "عنوان صحیح نمیباشد"),
      brief: Yup.string()
        .trim()
        .required("خلاصه اجباری است")
        .min(20, "حداقل کاراکتر خلاصه ۲۰ میباشد")
        .max(200, "حداکثر کاراکتر خلاصه ۲۰۰ میباشد.")
        .matches(/^[\u0600-\u06FFa-zA-Z0-9\s]{20,200}$/i, "خلاصه صحیح نمیباشد"),
      content: Yup.string()
        .trim()
        .required("توضیحات اجباری است")
        .min(20, "حداقل کاراکتر توضیحات ۲۰ میباشد")
        .matches(/^[\u0600-\u06FFa-zA-Z0-9\s]{20,}$/i, "توضیحات صحیح نمیباشد"),
      image: Yup.string().trim().required("تصویر مقاله اجباری است"),
    });
    try {
      await validationSchema.validate(body);
    } catch (e: any) {
      return NextResponse.json({ message: e.message }, { status: 400 });
    }
    try {
      const user = await prisma.article.create({
        data: { ...body },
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
    const body = await req.json();
    const validationSchema = Yup.object().shape({
      title: Yup.string()
        .trim()
        .required("عنوان اجباری است")
        .min(3, "حداقل کاراکتر عنوان ۳ میباشد")
        .max(60, "حداکثر کاراکتر عنوان ۶۰ میباشد.")
        .matches(/^[\u0600-\u06FFa-zA-Z0-9\s]{3,60}$/i, "عنوان صحیح نمیباشد"),
      brief: Yup.string()
        .trim()
        .required("خلاصه اجباری است")
        .min(20, "حداقل کاراکتر خلاصه ۲۰ میباشد")
        .max(200, "حداکثر کاراکتر خلاصه ۲۰۰ میباشد.")
        .matches(/^[\u0600-\u06FFa-zA-Z0-9\s]{20,200}$/i, "خلاصه صحیح نمیباشد"),
      content: Yup.string()
        .trim()
        .required("توضیحات اجباری است")
        .min(20, "حداقل کاراکتر توضیحات ۲۰ میباشد")
        .matches(/^[\u0600-\u06FFa-zA-Z0-9\s]{20,}$/i, "توضیحات صحیح نمیباشد"),
    });
    try {
      await validationSchema.validate(body);
    } catch (e: any) {
      return NextResponse.json({ message: e.message }, { status: 400 });
    }
    const article = await prisma.article.findUnique({ where: { id: body.id } });
    if (!article) {
      return NextResponse.json(
        { message: "مقاله مورد نظر یافت نشد" },
        { status: 400 }
      );
    }
    try {
      unlink(path.join(process.cwd(), "public/uploads/" + article.image));
    } catch (e) {}
    try {
      const article = await prisma.article.updateMany({
        where: { id: body.id },
        data: { ...body },
      });
      return NextResponse.json({ article }, { status: 201 });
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
      const [articles, meta] = await prisma.article
        .paginate({
          select: {
            id: true,
            title: true,
            brief: true,
            content: true,
            createdAt: true,
            updatedAt: false,
            image: true,
          },
        })
        .withPages({
          limit: 10,
          page: currentPage,
          includePageCount: true,
        });
      return NextResponse.json(
        { success: true, data: articles, meta: meta },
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
