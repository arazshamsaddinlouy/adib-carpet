import { Container } from "react-bootstrap";
import Header from "../header/header";
import styles from "./home-services.module.scss";
import Image from "next/image";
import carpet from "../../assets/images/carpet.jpg";

export default function HomeServices() {
  return (
    <Container>
      <div className={styles.headerContainer}>
        <div className={styles.circleMiddleOne} />
        <div className={styles.circleMiddleTwo} />
        <Header headerTitle="کارخانه قالیشویی روژین" />
        <p className={styles.contentForIntro}>
          کارخانه قالیشویی روژین با بهره گیری از روش های شستشوی مخصوص هر فرش و
          همچنین خبره ترین کارکنان، بهترین خدمات جهت خدمت رسانی به مردم فراهم
          آورده است. همچنین یکی از برترین و معتبرترین کارخانه های شستشوی فرش در
          ایران و جهان می باشد که تمامی مراحل شستشوی فرش شما را بدون عیب و نقص
          انجام میدهد.
        </p>
      </div>
      <div className={styles.boxForContent}>
        <div className={styles.listOfItems}>
          <ul>
            <li>
              استفاده از بهترین شوینده های درجه یک و نانوشویی ( برای اولین بار
              در شستشوی فرش)
            </li>
            <li>استفاده از دستگاه های مجهز و روز دنیا در شستشوی فرش</li>
            <li>پرسنل حرفه ای و ماهرترین رفوگر ها</li>
            <li>ضمانتنامه کتبی برای تمامی خدمات</li>
            <li>ارائه خدمات در ۷ روز هفته، حتی روزهای تعطیل رسمی</li>
            <li>سرویس دهی در سراسر مناطق تهران، کرج و تبریز</li>
            <li>شستشو و آبکشی تمامی فرشها به صورت اسلامی</li>
            <li>امکان ثبت سفارش آنلاین در ۲۴ ساعت شبانه روز</li>
          </ul>
        </div>
        <div className={styles.imageForContentBox}>
          <div className={styles.hoverImage} />
          <Image src={carpet} alt={"قالی شویی روژین"} width={520} />
        </div>
      </div>
    </Container>
  );
}
