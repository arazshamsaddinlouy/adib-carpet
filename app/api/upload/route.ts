import { NextRequest, NextResponse } from "next/server";
import path from "path";
import { writeFile } from "fs/promises";

import * as Yup from "yup";
export const POST = async (req: NextRequest, res: NextResponse) => {
  const formData = await req.formData();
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
  const file = formData.get("file");
  if (!file) {
    return NextResponse.json({ error: "No files received." }, { status: 400 });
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
      status: 201,
      data: { filename: filename },
    });
  } catch (error) {
    return NextResponse.json({ Message: "Failed", status: 500 });
  }
};

export const DELETE = async (req: NextRequest, res: NextResponse) => {};
