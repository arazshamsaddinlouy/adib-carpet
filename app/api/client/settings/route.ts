import { prisma } from "../../lib/prisma";
import { NextRequest, NextResponse } from "next/server";
export async function GET(req: NextRequest) {
  try {
    const page = req.nextUrl.searchParams.get("page");

    let currentPage = 1;
    if (page && !isNaN(Number(page + ""))) {
      currentPage = Number(page);
    }
    const [settings, meta] = await prisma.setting
      .paginate({
        select: {
          id: true,
          phone: true,
          workingHours: true,
          email: true,
          smsNumber: true,
          address: true,
        },
      })
      .withPages({
        limit: 10,
        page: currentPage,
        includePageCount: true,
      });
    return NextResponse.json(
      { success: true, data: settings, meta: meta },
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
}
