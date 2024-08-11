import { NextRequest, NextResponse } from "next/server";
import path from "path";
import { writeFile, unlink } from "fs/promises";
import * as Yup from "yup";

export const POST = async (req: NextRequest, res: NextResponse) => {
  const formData = await req.formData();
  const file = formData.get("file");
  if (!file) {
    return NextResponse.json({ error: "فایل اجباری است" }, { status: 400 });
  }
  const buffer = Buffer.from(await (file as File).arrayBuffer());
  const filename = Date.now() + "_" + (file as File).name.replaceAll(" ", "_");
  try {
    await writeFile(
      path.join(process.cwd(), "public/uploads/" + filename),
      buffer
    );
    return NextResponse.json({
      Message: "Success",
      status: 200,
      data: { filename: filename },
    });
  } catch (e: any) {
    return NextResponse.json({ message: e.message }, { status: 400 });
  }
};

export const DELETE = async (req: NextRequest, res: NextResponse) => {
  const body = await req.json();
  if (!body.filename) {
    return NextResponse.json({ error: "نام فایل اجباری است" }, { status: 400 });
  }
  try {
    const filename = body.filename;
    unlink(path.join(process.cwd(), "public/uploads/" + filename));
    return NextResponse.json({
      Message: "حذف شد",
      status: 200,
      data: { filename: filename },
    });
  } catch (e: any) {
    return NextResponse.json({ message: e.message }, { status: 400 });
  }
};
