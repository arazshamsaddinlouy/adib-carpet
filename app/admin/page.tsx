"use client";

import OtherPageLayout from "../components/other-pages-layout/_layout";
import AdminLayout from "./admin-layout/admin-layout";
export default function Admin() {
  return (
    <OtherPageLayout>
      <AdminLayout>
        <h1>hello</h1>
      </AdminLayout>
    </OtherPageLayout>
  );
}
