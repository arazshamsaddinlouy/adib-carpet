"use client";

import { ReactNode, useEffect, useState } from "react";
import Navbar from "../navbar";
import styles from "./layout.module.scss";
import Footer from "../footer";
import { SessionProvider } from "next-auth/react";
import { Setting } from "@prisma/client";
export default function OtherPageLayout({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Setting[]>([]);

  useEffect(() => {
    async function fetchSettingsData() {
      const fetchedSettings = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/client/settings`
      ).then((res) => res.json());
      setSettings(fetchedSettings?.data);
    }
    fetchSettingsData();
  }, []);
  return (
    <>
      <SessionProvider>
        <div className={styles.headerLayout}>
          <Navbar settings={settings} />
        </div>
        <main>{children}</main>
        <Footer />
      </SessionProvider>
    </>
  );
}
