import styles from "./article-card.module.scss";
import articleImage from "../../assets/images/gallery.jpg";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faCalendar } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
export default function ArticleCard() {
  return (
    <div className={styles.articleBoxWrapper}>
      <div className={styles.articleImage}>
        <Image src={articleImage} alt={"مقاله"} />
      </div>
      <div className={styles.articleTitle}>فرش بهترین ویژگی هست که دارید</div>
      <div className={styles.articleSubTitle}>
        بهترین ویژگی یک فرش میتواند هر چیزی باشد پس بهتر است در نگهداری آن کوشا
        باشید
      </div>
      <div className={styles.articleFooterInfo}>
        <div className={styles.date}>
          <FontAwesomeIcon icon={faCalendar} /> تاریخ انتشار : ۲۲ خرداد ۱۴۰۳
        </div>
        <div className={styles.more}>
          <Link href={"/articles/1"}>
            مطالعه
            <FontAwesomeIcon icon={faArrowLeft} />
          </Link>
        </div>
      </div>
    </div>
  );
}
