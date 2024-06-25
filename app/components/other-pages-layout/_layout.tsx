import { ReactNode } from "react";
import Navbar from "../navbar";
import styles from "./layout.module.scss";
export default function OtherPageLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <div className={styles.headerLayout}>
        <Navbar />
      </div>
      <main>{children}</main>
    </>
  );
}
