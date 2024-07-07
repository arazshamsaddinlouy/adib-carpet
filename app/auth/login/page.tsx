"use client";

import OtherPageLayout from "@/app/components/other-pages-layout/_layout";
import { signIn } from "next-auth/react";

export default function LoginPage() {
  return (
    <OtherPageLayout>
      <button
        onClick={() => signIn("credentials")}
        className="mt-5"
        color="indigo"
      >
        <span>login</span>
      </button>
    </OtherPageLayout>
  );
}
