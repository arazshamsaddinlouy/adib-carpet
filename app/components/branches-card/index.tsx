import styles from "./branches-card.module.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone } from "@fortawesome/free-solid-svg-icons";
export default function BranchesCard() {
  return (
    <div className={styles.branchesWrapper}>
      <div className={styles.branchesTitle}>شعبه تجریش</div>
      <div className={styles.branchesSubTitle}>
        <FontAwesomeIcon icon={faPhone} /> ۰۲۱-۲۲۵۶۳۴۴۴
      </div>
      <div className={styles.branchesSubTitle}>
        <FontAwesomeIcon icon={faPhone} /> ۰۲۱-۲۲۵۶۳۴۴۴
      </div>
    </div>
  );
}
