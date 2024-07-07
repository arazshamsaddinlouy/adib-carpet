import { ReactNode } from "react";
import Navbar from "../navbar";
import styles from "./layout.module.scss";
import Footer from "../footer";
import { SessionProvider } from "next-auth/react";
export default function OtherPageLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SessionProvider>
        <div className={styles.headerLayout}>
          <Navbar />
        </div>
        <main>{children}</main>
        <Footer />
      </SessionProvider>
    </>
  );
}
