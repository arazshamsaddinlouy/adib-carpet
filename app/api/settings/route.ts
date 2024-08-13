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

  const price = await prisma.setting.findUnique({
    where: {
      id: body.id,
    },
  });
  if (!price) {
    errors.push("تنظیمات یافت نشد");
    return NextResponse.json({ errors }, { status: 400 });
  }
  const deleteSettings = await prisma.setting.deleteMany({
    where: { id: body.id },
  });
  return NextResponse.json({ deleteSettings }, { status: 200 });
}
// function to create user in our database
export async function POST(req: NextRequest) {
  const session = await getServerSession();
  if (session) {
    const body = await req.json();
    const validationSchema = Yup.object().shape({
      phone: Yup.string()
        .trim()
        .max(13, "حداکثر کاراکتر تلفن ۱۳ میباشد.")
        .matches(/^$|[0-9]$/, "تلفن صحیح نمیباشد"),
      address: Yup.string()
        .trim()
        .max(300, "حداکثر کاراکتر آدرس ۳۰۰ میباشد.")
        .matches(/^$|[\u0600-\u06FFa-zA-Z0-9\s]$/, "آدرس معتبر نمیباشد"),
      workingHours: Yup.string()
        .trim()
        .max(200, "حداکثر کاراکتر ساعات کاری ۲۰۰ میباشد.")
        .matches(/^$|[\u0600-\u06FFa-zA-Z0-9\s]$/, "ساعات کاری معتبر نمیباشد"),
      email: Yup.string()
        .trim()
        .email("ایمیل معتبر نمیباشد")
        .max(200, "حداکثر کاراکتر ایمیل ۳۰۰ میباشد."),
      smsNumber: Yup.string()
        .trim()
        .max(200, "حداکثر کاراکتر آدرس ۲۰۰ میباشد.")
        .matches(/^$|[0-9-]$/, "شماره پیامکی معتبر نمیباشد"),
    });
    try {
      await validationSchema.validate(body);
    } catch (e: any) {
      return NextResponse.json({ message: e.message }, { status: 400 });
    }
    try {
      const setting = await prisma.setting.create({
        data: { ...body },
      });
      return NextResponse.json({ setting }, { status: 201 });
    } catch (e: any) {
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
      } else {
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
      phone: Yup.string()
        .trim()
        .max(13, "حداکثر کاراکتر تلفن ۱۳ میباشد.")
        .matches(/^$|[0-9]$/, "تلفن صحیح نمیباشد"),
      address: Yup.string()
        .trim()
        .max(300, "حداکثر کاراکتر آدرس ۳۰۰ میباشد.")
        .matches(/^$|[\u0600-\u06FFa-zA-Z0-9\s]$/, "آدرس معتبر نمیباشد"),
      workingHours: Yup.string()
        .trim()
        .max(200, "حداکثر کاراکتر ساعات کاری ۲۰۰ میباشد.")
        .matches(/^$|[\u0600-\u06FFa-zA-Z0-9\s]$/, "ساعات کاری معتبر نمیباشد"),
      email: Yup.string()
        .trim()
        .email("ایمیل معتبر نمیباشد")
        .max(200, "حداکثر کاراکتر ایمیل ۳۰۰ میباشد."),
      smsNumber: Yup.string()
        .trim()
        .max(200, "حداکثر کاراکتر آدرس ۲۰۰ میباشد.")
        .matches(/^$|[0-9-]$/, "شماره پیامکی معتبر نمیباشد"),
    });
    try {
      await validationSchema.validate(body);
    } catch (e: any) {
      return NextResponse.json({ message: e.message }, { status: 400 });
    }
    const price = await prisma.setting.findUnique({ where: { id: body.id } });
    if (!price) {
      return NextResponse.json(
        { message: "مقاله مورد نظر یافت نشد" },
        { status: 400 }
      );
    }
    try {
      const price = await prisma.setting.updateMany({
        where: { id: body.id },
        data: { ...body },
      });
      return NextResponse.json({ price }, { status: 201 });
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
      const [prices, meta] = await prisma.setting
        .paginate({
          select: {
            id: true,
            phone: true,
            email: true,
            address: true,
            smsNumber: true,
            workingHours: true,
            createdAt: true,
            updatedAt: false,
          },
        })
        .withPages({
          limit: 10,
          page: currentPage,
          includePageCount: true,
        });
      return NextResponse.json(
        { success: true, data: prices, meta: meta },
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
