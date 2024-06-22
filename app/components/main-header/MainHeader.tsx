import Image from "next/image";
import styles from "./main-header.module.scss";

export default function MainHeader() {
  return (
    <div className={styles.mainHeader}>
      <div className={styles.circleOne}></div>
      <div className={styles.circleTwo}></div>
      <div className={styles.circleThree}></div>
      <div className={styles.headerBuildingItem}></div>
    </div>
  );
}
