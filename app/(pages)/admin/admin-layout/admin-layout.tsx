"use client";
import { signOut, useSession } from "next-auth/react";
import styles from "./admin-layout.module.scss";
import { ReactNode } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSignOut,
  faBasketShopping,
  faNewspaper,
  faImages,
  faList,
  faUsers,
  faMoneyCheck,
  faGears,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { ConfigProvider } from "antd";
import faIR from "antd/locale/fa_IR";
import Navbar from "@/app/components/navbar";
import { NextAuthProvider } from "@/app/components/next-auth-provider";
export const dynamic = "force-dynamic";

export default function AdminLayout({
  children,
  activeMenu,
}: {
  children: ReactNode;
  activeMenu?: string;
}) {
  const { data: session } = useSession();
  return (
    <NextAuthProvider>
      <ConfigProvider locale={faIR} direction="rtl">
        <div className={styles.headerLayout}>
          <Navbar />
        </div>
        <div className="container">
          <div className={styles.adminWrapper}>
            <div className={styles.adminNameWrapper}>
              <div>{session?.user?.name} خوش آمدید</div>

              <div>
                <button onClick={() => signOut()}>
                  <FontAwesomeIcon
                    icon={faSignOut}
                    className={styles.logoutIcon}
                  />
                  خروج
                </button>
              </div>
            </div>
            <div className={styles.adminContainer}>
              <div className={styles.adminContent}>{children}</div>
              <div className={styles.adminSidebar}>
                <div className={styles.headerSidebar}>
                  <FontAwesomeIcon icon={faList} />
                  منوی پنل مدیریت
                </div>
                <ul className={styles.sidebarMenu}>
                  <li
                    className={activeMenu === "orders" ? styles.activeMenu : ""}
                  >
                    <Link href={"/admin/orders"}>
                      <FontAwesomeIcon icon={faBasketShopping} /> فرم سفارشات
                    </Link>
                  </li>
                  <li
                    className={
                      activeMenu === "settings" ? styles.activeMenu : ""
                    }
                  >
                    <Link href={"/admin/settings"}>
                      <FontAwesomeIcon icon={faGears} /> تنظیمات سایت
                    </Link>
                  </li>
                  <li
                    className={activeMenu === "prices" ? styles.activeMenu : ""}
                  >
                    <Link href={"/admin/prices"}>
                      <FontAwesomeIcon icon={faMoneyCheck} /> قیمت گذاری ها
                    </Link>
                  </li>
                  <li
                    className={
                      activeMenu === "articles" ? styles.activeMenu : ""
                    }
                  >
                    <Link href={"/admin/articles"}>
                      <FontAwesomeIcon icon={faNewspaper} /> مقالات
                    </Link>
                  </li>
                  <li
                    className={
                      activeMenu === "contacts" ? styles.activeMenu : ""
                    }
                  >
                    <Link href={"/admin/contacts"}>
                      <FontAwesomeIcon icon={faPhone} /> تلفن های تماس
                    </Link>
                  </li>
                  <li
                    className={
                      activeMenu === "galleries" ? styles.activeMenu : ""
                    }
                  >
                    <Link href={"/admin/galleries"}>
                      <FontAwesomeIcon icon={faImages} /> گالری تصاویر
                    </Link>
                  </li>
                  <li
                    className={activeMenu === "users" ? styles.activeMenu : ""}
                  >
                    <Link href={"/admin/users"}>
                      <FontAwesomeIcon icon={faUsers} /> لیست مدیران
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </ConfigProvider>
    </NextAuthProvider>
  );
}
