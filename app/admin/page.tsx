"use client";

import { signOut, useSession } from "next-auth/react";
export default function Admin() {
  const { data: session } = useSession();

  return (
    <div>
      {session?.user?.name}
      <button onClick={() => signOut()}>logout</button>
    </div>
  );
}
