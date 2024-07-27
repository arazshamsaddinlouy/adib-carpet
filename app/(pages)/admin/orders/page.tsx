"use client";

import OtherPageLayout from "../../../components/other-pages-layout/_layout";
import AdminLayout from "../admin-layout/admin-layout";
import styles from "./admin-order.module.scss";

export default function AdminOrders() {
  return (
    <OtherPageLayout>
      <AdminLayout activeMenu={"orders"}>
        <h1>Orders</h1>
      </AdminLayout>
    </OtherPageLayout>
  );
}
