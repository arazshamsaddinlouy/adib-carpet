import styles from "./header.module.scss";

export default function Header({ headerTitle }: { headerTitle: string }) {
  return (
    <div className={styles.header}>
      <span>
        <span className={styles.titleText}>{headerTitle}</span>
        <span className={styles.borderThrough} />
      </span>
    </div>
  );
}
