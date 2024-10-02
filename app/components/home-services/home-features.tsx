import { Container } from "react-bootstrap";
import styles from "./home-services.module.scss";
import ghaliShooyi from "../../assets/images/ghalishooi.jpeg";
import Image from "next/image";
export default function HomeFeatures() {
  return (
    <Container>
      <div className={`${styles.boxForContent} ${styles.boxReverse}`}>
        <div className={styles.listOfItems}>
          <p className={styles.contentForIntroFullRight}>
            قالی شویی روژین از بهترین شوینده ها و با فرمولاسیون خاص بهره میگیرد.
            تمامی فرش ها در سالن های شستشوی مربوطه در دستگاه های مناسب شسته می
            شوند. بعد از شستشوی فرش، آب فرش ها توسط دستگاه های آبگیری، تا حد
            امکان گرفته می شود.
            <br />
            خشک کردن فرش ها پس از قالیشویی، در گرمخانه مجهز به موتور های توربو
            انجام می شود. و پس از شستشوی فرش ها در محیط باز خشک نمی شوند تا از
            آلودگی محیطی به دور باشند. شرایط محیطی بر روند خشک شدن فرش ها تاثیر
            گذار نیست به همین سبب علت تحویل دادن فرش ها در روژین ۲ روز کاری می
            باشد.
            <br />
            سرویس های قالیشویی و خشکشویی حتی در ایام تعطیل نیز فعال می باشند.
          </p>
        </div>
        <div className={styles.imageForContentBox}>
          <div className={styles.hoverImage} />
          <Image src={ghaliShooyi} alt={"قالی شویی روژین"} width={520} />
        </div>
      </div>
    </Container>
  );
}
