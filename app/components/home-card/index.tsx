import Image, { StaticImageData } from "next/image";
import styles from "./home-card.module.scss";

export default function HomeCard({
  title,
  subtitle,
  icon,
}: {
  title: string;
  subtitle: string;
  icon: StaticImageData;
}) {
  return (
    <div className={styles.cardWrapper}>
      <div className={styles.icon}>
        <Image src={icon} alt={title} height={100} />
      </div>
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.subtitle}>{subtitle}</div>
    </div>
  );
}
