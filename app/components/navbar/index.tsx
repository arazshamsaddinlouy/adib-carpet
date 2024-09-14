"use client";

import styles from "./navbar.module.scss";
import Image from "next/image";
import supportImage from "../../assets/images/support.svg";
import { faArrowLeftLong, faNavicon } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import Drawer from "react-modern-drawer";
import "react-modern-drawer/dist/index.css";
import { useEffect, useState } from "react";
import { Setting } from "@prisma/client";
import logo from "./logo.jpg";
export default function Navbar() {
  const [settings, setSettings] = useState<Setting[]>([]);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const toggleDrawer = () => {
    setIsOpen((prevState) => !prevState);
  };

  useEffect(() => {
    const fetchData = async () => {
      const { data } = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/client/settings`,
        { next: { revalidate: 1 } }
      ).then((res) => res.json());
      setSettings(data);
    };
    fetchData();
  }, []);
  return (
    <>
      <div className={styles.navbarWrapper}>
        <button className={styles.navMenu} onClick={toggleDrawer}>
          <FontAwesomeIcon icon={faNavicon} />
        </button>
        <div className={styles.menuLogoMobile}>
          <Image src={logo} alt={"قالی شویی روژین"} height={120} />
        </div>
        <ul className={styles.menuList}>
          <li className={styles.logoMenuItem}>
            <Image src={logo} alt={"قالی شویی روژین"} height={120} />
          </li>
          <li>
            <Link href={"/"}>صفحه اصلی</Link>
          </li>
          <li>
            <Link href={"/services"}>خدمات</Link>
          </li>
          <li>
            <Link href={"/articles"}>مقالات</Link>
          </li>
          <li>
            <Link href={"/branches"}>شماره تلفن شعب</Link>
          </li>
          <li>
            <Link href={"/about"}>درباره ما</Link>
          </li>
          <li>
            <div className={styles.navSupportIcon}>
              <div className={styles.iconSupportImage}>
                <Image
                  height={35}
                  src={supportImage}
                  alt={"تماس با قالی شویی روژین"}
                />
              </div>
              <div className={styles.supportInfo}>
                <div className={styles.topSupportTitle}>
                  تماس با پشتیبانی روژین
                </div>
                <div className={styles.supportPhone}>
                  {Array.isArray(settings) && settings.length > 0
                    ? settings[settings.length - 1].phone
                    : ""}
                </div>
              </div>
            </div>
          </li>
          <li className={styles.orderCarpet}>
            <Link href={"/order"}>
              سفارش قالی شویی
              <FontAwesomeIcon icon={faArrowLeftLong} />
            </Link>
          </li>
        </ul>
      </div>
      <Drawer
        open={isOpen}
        onClose={toggleDrawer}
        direction="right"
        className={"drawer-module-list"}
      >
        <ul>
          <li>
            <Link href={"/"}>صفحه اصلی</Link>
          </li>
          <li>
            <Link href={"/services"}>خدمات</Link>
          </li>
          <li>
            <Link href={"/articles"}>مقالات</Link>
          </li>
          <li>
            <Link href={"/branches"}>شماره تلفن شعب</Link>
          </li>
          <li>
            <Link href={"/about"}>درباره ما</Link>
          </li>
        </ul>
        <div className="order-carpet-wash-wrapper">
          <div className={"order-carpet-wash"}>
            <Link href={"/order"}>
              سفارش قالی شویی
              <FontAwesomeIcon icon={faArrowLeftLong} />
            </Link>
          </div>
        </div>
      </Drawer>
    </>
  );
}
