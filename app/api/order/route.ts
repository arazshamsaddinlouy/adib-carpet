import { prisma } from "../lib/prisma";
import * as Yup from "yup";
import { Prisma } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";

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

  const order = await prisma.order.findUnique({
    where: {
      id: body.id,
    },
  });
  if (!order) {
    errors.push("مقاله یافت نشد");
    return NextResponse.json({ errors }, { status: 400 });
  }
  const deleteOrders = await prisma.order.deleteMany({
    where: { id: body.id },
  });
  return NextResponse.json({ deleteOrders }, { status: 200 });
}
// function to create user in our database
export async function POST(req: NextRequest) {
  const body = await req.json();
  const validationSchema = Yup.object().shape({
    name: Yup.string()
      .trim()
      .required("نام اجباری است")
      .min(3, "حداقل کاراکتر نام ۳ میباشد")
      .max(60, "حداکثر کاراکتر نام ۶۰ میباشد.")
      .matches(/^[\u0600-\u06FF\s]{3,60}$/i, "نام صحیح نمیباشد"),
    family: Yup.string()
      .trim()
      .required("نام خانوادگی اجباری است")
      .min(3, "حداقل کاراکتر نام خانوادگی ۳ میباشد")
      .max(60, "حداکثر کاراکتر نام خانوادگی ۶۰ میباشد.")
      .matches(/^[\u0600-\u06FF\s]{3,60}$/i, "نام خانوادگی صحیح نمیباشد"),
    contact: Yup.string()
      .trim()
      .required("شماره تماس اجباری است")
      .min(3, "حداقل کاراکتر شماره تماس ۳ میباشد")
      .max(13, "حداکثر کاراکتر شماره تماس ۱۳ میباشد.")
      .matches(/^[0-9\s]{3,13}$/i, "شماره تماس صحیح نمیباشد"),
    address: Yup.string()
      .trim()
      .required("آدرس اجباری است")
      .min(3, "حداقل کاراکتر آدرس ۲۰ میباشد")
      .max(100, "حداقل کاراکتر آدرس ۲۰ میباشد")
      .matches(/^[\u0600-\u06FF-،\s]{3,100}$/i, "آدرس صحیح نمیباشد"),
    description: Yup.string()
      .trim()
      .max(300, "حداقل کاراکتر توضیحات ۳۰۰ میباشد")
      .matches(/^$|[\u0600-\u06FFa-zA-Z0-9\s]$/i, "توضیحات صحیح نمیباشد"),
  });
  try {
    await validationSchema.validate(body);
  } catch (e: any) {
    return NextResponse.json({ message: e.message }, { status: 400 });
  }
  try {
    const order = await prisma.order.create({
      data: { ...body },
    });
    return NextResponse.json({ order }, { status: 201 });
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
      const [orders, meta] = await prisma.order
        .paginate({
          select: {
            id: true,
            name: true,
            family: true,
            address: true,
            contact: true,
            createdAt: false,
            updatedAt: false,
            description: true,
          },
          orderBy: {
            id: "desc",
          },
        })
        .withPages({
          limit: 10,
          page: currentPage,
          includePageCount: true,
        });
      return NextResponse.json(
        { success: true, data: orders, meta: meta },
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
