"use client";

import { signIn } from "next-auth/react";
export default async function Admin() {
  return (
    <>
      Not signed in <br />
      <button onClick={() => signIn()}>Sign in</button>
    </>
  );
}
