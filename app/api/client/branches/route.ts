import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../lib/prisma";
export async function GET(req: NextRequest) {
  try {
    const page = req.nextUrl.searchParams.get("page");

    let currentPage = 1;
    if (page && !isNaN(Number(page + ""))) {
      currentPage = Number(page);
    }
    const [contacts, meta] = await prisma.contact
      .paginate({
        select: {
          id: true,
          name: true,
          phone: true,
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
      { success: true, data: contacts, meta: meta },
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
