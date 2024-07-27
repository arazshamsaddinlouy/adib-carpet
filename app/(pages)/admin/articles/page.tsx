"use client";

import OtherPageLayout from "../../../components/other-pages-layout/_layout";
import AdminLayout from "../admin-layout/admin-layout";
import styles from "./admin-articles.module.scss";

export default function AdminArticles() {
  return (
    <OtherPageLayout>
      <AdminLayout activeMenu={"articles"}>
        <h1>Articles</h1>
      </AdminLayout>
    </OtherPageLayout>
  );
}
