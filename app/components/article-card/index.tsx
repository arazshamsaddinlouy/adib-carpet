import styles from "./article-card.module.scss";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faCalendar } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { Article } from "@prisma/client";
export default function ArticleCard({ article }: { article: Article }) {
  return (
    <div className={styles.articleBoxWrapper}>
      <div className={styles.articleImage}>
        <Image
          src={`/uploads/articles/${article.image}`}
          width={200}
          height={100}
          alt={article.title}
        />
      </div>
      <div className={styles.articleTitle}>{article.title}</div>
      <div className={styles.articleSubTitle}>{article.brief}</div>
      <div className={styles.articleFooterInfo}>
        <div className={styles.date}>
          <FontAwesomeIcon icon={faCalendar} /> تاریخ انتشار : ۲۲ خرداد ۱۴۰۳
        </div>
        <div className={styles.more}>
          <Link href={`/articles/${article.id}`}>
            مطالعه
            <FontAwesomeIcon icon={faArrowLeft} />
          </Link>
        </div>
      </div>
    </div>
  );
}
