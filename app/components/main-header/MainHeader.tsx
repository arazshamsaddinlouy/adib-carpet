import Image from "next/image";
import styles from "./main-header.module.scss";

export default function MainHeader() {
  return (
    <div className={styles.mainHeader}>
      <div className={styles.headerBuildingItem}></div>
    </div>
  );
}
