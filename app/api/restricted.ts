import { getServerSession } from "next-auth/next";
import { authOptions } from "./auth/[...nextauth]";
import { NextResponse } from "next/server";
export default async (req: any, res: any) => {
  const session = await getServerSession(req, res, authOptions);
  if (session) {
    NextResponse.json({
      content:
        "This is protected content. You can access this content because you are signed in.",
    });
  } else {
    NextResponse.json({
      error:
        "You must be signed in to view the protected content on this page.",
    });
  }
};
