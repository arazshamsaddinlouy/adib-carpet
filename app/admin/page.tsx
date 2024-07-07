"use client";

import { signOut, useSession } from "next-auth/react";
import OtherPageLayout from "../components/other-pages-layout/_layout";
export default function Admin() {
  const { data: session } = useSession();

  return (
    <OtherPageLayout>
      <button onClick={() => signOut()}>logout</button>
    </OtherPageLayout>
  );
}
