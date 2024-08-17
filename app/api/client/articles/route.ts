import { prisma } from "../../lib/prisma";
import { NextRequest, NextResponse } from "next/server";
export async function GET(req: NextRequest) {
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
}
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (!body.id) {
      return NextResponse.json(
        {
          success: false,
          message: "شناسه یافت نشد",
        },
        {
          status: 400,
        }
      );
    }
    const article = await prisma.article.findUnique({
      where: {
        id: body.id,
      },
    });
    if (!article) {
      return NextResponse.json(
        {
          success: false,
          message: "مقاله یافت نشد",
        },
        {
          status: 404,
        }
      );
    }
    return NextResponse.json({ success: true, data: article }, { status: 200 });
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
