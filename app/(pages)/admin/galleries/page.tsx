"use client";

import OtherPageLayout from "../../../components/other-pages-layout/_layout";
import AdminLayout from "../admin-layout/admin-layout";
import styles from "./admin-order.module.scss";

export default function AdminGalleries() {
  return (
    <OtherPageLayout>
      <AdminLayout activeMenu={"galleries"}>
        <h1>Galleries</h1>
      </AdminLayout>
    </OtherPageLayout>
  );
}
