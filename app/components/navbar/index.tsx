import styles from "./navbar.module.scss";
import Image from "next/image";
import supportImage from "../../assets/images/support.svg";
import {
  faArrowLeftLong,
  faSearchPlus,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

export default function Navbar() {
  return (
    <div className={styles.navbarWrapper}>
      <ul className={styles.menuList}>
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
              <div className={styles.supportPhone}>2704 - 021</div>
            </div>
          </div>
        </li>
        <li className={styles.orderCarpet}>
          <Link href={"/order"}>
            سفارش قالی شویی
            <FontAwesomeIcon icon={faArrowLeftLong} />
          </Link>
        </li>
        <li className={styles.searchMenuIcon}>
          <FontAwesomeIcon icon={faSearchPlus} />
        </li>
      </ul>
    </div>
  );
}
