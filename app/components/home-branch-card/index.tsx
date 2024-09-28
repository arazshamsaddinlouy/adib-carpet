import { StaticImageData } from "next/image";
import styles from "./home-branch-card.module.scss";
import Image from "next/image";

export default function HomeBranchCard({
  label,
  phone,
  image,
}: {
  label: string;
  phone: string;
  image: StaticImageData;
}) {
  return (
    <div className={styles.homeCardWrapper}>
      <div className={styles.imageWrapper}>
        <Image src={image} alt={label} width={200} />
      </div>
      <div className={styles.gradient}>
        <div className={styles.info}>
          <div className={styles.label}>{label}</div>
          <div className={styles.phone}>{phone}</div>
        </div>
      </div>
    </div>
  );
}
