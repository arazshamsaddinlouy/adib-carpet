import { Col, Container, Row } from "react-bootstrap";
import styles from "./order.module.scss";
import OtherPageLayout from "../components/other-pages-layout/_layout";
import Header from "../components/header/header";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone } from "@fortawesome/free-solid-svg-icons";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    template: "%s | قالی شویی روژین",
    default: "سفارش آنلاین",
  },
  description: "سفارش آنلاین قالی شویی روژین",
  metadataBase: new URL("https://rozhincarpet.com"),
};
export default function order() {
  return (
    <OtherPageLayout>
      <Container>
        <Header headerTitle="سفارش آنلاین" />
        <Row>
          <Col xs={6}>
            <div className={styles.listOfOrder}>
              <b>نحوه سفارش قالیشویی</b>
              <ul>
                <li>آنلاین فرم فوق را تکمیل نمایید.</li>
                <li>
                  در کمترین زمان ممکن از واحد IT با شما تماس گرفته می شود. از
                </li>
                <li>
                  نزدیکترین شعبه برای شما سرویس اعزام شده و سرویسکار خدمت شما می
                  رسد.
                </li>
                <li>
                  پس از توافق فرشها به کارخانه اعزام می شود. خدمات در محل ( بسته
                  به نوع سفارش قالی شویی یا شستشوی مبل ) انجام می شود.
                </li>
              </ul>
            </div>
            <div className={styles.extraInfo}>
              <b>سفارش آنلاین کارخانه قالیشویی ادیب</b>
              <div className={styles.moreInfoOrder}>
                کافی است هر زمانی از ۲۴ ساعت روز که نیاز به خدماتی نظیر قالیشویی
                و شستشوی مبل در منزل داشتید، فرم بالا را کامل بفرمایید. خدمات
                آنلاین قالیشویی ادیب در تهران و حومه، کرج و حومه و تبریز انجام
                می شود و همچنین شایان ذکر است که با پر کردن فرم بالا ۲۰ % تخفیف
                می گیرید. تماس همکاران ما در اولین فرصت و اعزام سرویسکار به محل
                شما در کوتاه ترین زمان ممکن انجام می شود. تحویل فرش های ماشینی ۲
                روز کاری و تحویل فرش های دستبافت ۷ الی ۱۰ روز کاری زمان می برد.
                اگر از خدمات شستشوی فرش و مبل در محل استفاده کنید، بین بازه
                زمانی ۹ صبح الی ۱۶ عصر، سرویسکار در محل شما حاضر می شود. تمام
                خدمات کارخانه قالیشویی ادیب شامل گارانتی و ضمانت نامه می باشد.
              </div>
            </div>
            <div className={styles.contactPhoneNumber}>
              <FontAwesomeIcon icon={faPhone} />
              <div>شماره تلفن سفارش: ۰۲۱-۲۲۳۳۱</div>
            </div>
          </Col>
          <Col xs={6}>
            <div className={styles.formContainer}>
              <div className={styles.appointmentTitle}>تماس</div>
              <div className={styles.appointmentSubTitle}>
                با متخصصان قالی شویی
              </div>
              <input placeholder="نام" />
              <input placeholder="نام خانوادگی" />
              <input placeholder="شماره تماس" />
              <input placeholder="آدرس" />
              <textarea placeholder="توضیحات"></textarea>
              <button>ثبت سفارش</button>
            </div>
          </Col>
        </Row>
      </Container>
    </OtherPageLayout>
  );
}
