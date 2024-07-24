import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { pagination } from "prisma-extension-pagination";

const prisma = new PrismaClient().$extends(pagination());

// Handles GET requests to /api
export async function GET(request: Request) {
  const [admins, meta] = await prisma.admin
    .paginate({
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
        updatedAt: true,
      },
    })
    .withPages({
      limit: 10,
    });
  return NextResponse.json({ data: admins, meta: meta });
}

export async function POST(request: Request) {
  return NextResponse.json({ message: "Hello World" });
}
