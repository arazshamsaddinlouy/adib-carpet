"use client";

import OtherPageLayout from "../../components/other-pages-layout/_layout";
import AdminLayout from "./admin-layout/admin-layout";
import styles from "./admin.module.scss";

export default function Admin() {
  return (
    <OtherPageLayout>
      <AdminLayout>
        <div className={styles.adminMainInfo}>
          <div className={styles.adminPanelHeader}>
            پنل ادمین قالی شویی روژین
          </div>
          <div className={styles.adminPanelSubHeader}>
            از طریق این پنل میتوانید مقالات و گالری تصاویر خود را در سایت
            بارگذاری کنید. همچنین سفارشات خود را در منوی فرم سفارشات مشاهده کنید
          </div>
        </div>
      </AdminLayout>
    </OtherPageLayout>
  );
}
