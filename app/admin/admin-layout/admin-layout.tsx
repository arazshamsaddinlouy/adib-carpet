import { useSession } from "next-auth/react";
import styles from "./admin-layout.module.scss";
import { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { data: session } = useSession();
  return (
    <div className="container">
      <div className={styles.adminWrapper}>
        <div className={styles.adminNameWrapper}>
          <span>{session?.user?.name} خوش آمدید</span>
        </div>
        <div className={styles.adminContainer}>
          <div className={styles.adminSidbar}></div>

          <div className={styles.adminContent}></div>
        </div>
      </div>
    </div>
  );
}
