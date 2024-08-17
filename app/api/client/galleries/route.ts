import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../lib/prisma";
export async function GET(req: NextRequest) {
  try {
    const page = req.nextUrl.searchParams.get("page");

    let currentPage = 1;
    if (page && !isNaN(Number(page + ""))) {
      currentPage = Number(page);
    }
    const [galleries, meta] = await prisma.gallery
      .paginate({
        select: {
          id: true,
          title: true,
          image: true,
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
      { success: true, data: galleries, meta: meta },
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
