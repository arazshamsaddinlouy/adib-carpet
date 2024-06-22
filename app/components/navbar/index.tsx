import styles from "./navbar.module.scss";
import Image from "next/image";
import supportImage from "../../assets/images/support.svg";
export default function Navbar() {
  return (
    <div className={styles.navbarWrapper}>
      <ul className={styles.menuList}>
        <li>صفحه اصلی</li>
        <li>خدمات</li>
        <li>مقالات</li>
        <li>شماره تلفن شعب</li>
        <li>درباره ما</li>
        <li>
          <div className={styles.navSupportIcon}>
            <div>
              <Image
                width={40}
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
        <li className={styles.orderCarpet}></li>
      </ul>
    </div>
  );
}
