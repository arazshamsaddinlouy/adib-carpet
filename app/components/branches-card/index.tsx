import styles from "./branches-card.module.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone } from "@fortawesome/free-solid-svg-icons";
import { Contact } from "@prisma/client";
export default function BranchesCard({ contact }: { contact: Contact }) {
  return (
    <div className={styles.branchesWrapper}>
      <div className={styles.branchesTitle}>{contact.name}</div>
      <div className={styles.branchesSubTitle}>
        <FontAwesomeIcon icon={faPhone} /> {contact.phone}
      </div>
    </div>
  );
}
