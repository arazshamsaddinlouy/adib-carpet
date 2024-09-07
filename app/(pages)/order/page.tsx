import { Col, Container, Row } from "react-bootstrap";
import styles from "./order.module.scss";
import OtherPageLayout from "../../components/other-pages-layout/_layout";
import Header from "../../components/header/header";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone } from "@fortawesome/free-solid-svg-icons";
import OrderForm from "@/app/components/order-form/OrderForm";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "ثبت سفارش - قالی شویی روژین",
};

export const dynamic = "force-dynamic";
export default async function QuickOrder() {
  const settings = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/client/settings`,
    { next: { revalidate: 1 } }
  ).then((res) => res.json());
  return (
    <OtherPageLayout>
      <Container>
        <Header headerTitle="سفارش آنلاین" />
        <Row className={styles.reverseOnXs}>
          <Col xs={12} md={6}>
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
              <b>سفارش آنلاین کارخانه قالیشویی روژین</b>
              <div className={styles.moreInfoOrder}>
                کافی است هر زمانی از ۲۴ ساعت روز که نیاز به خدماتی نظیر قالیشویی
                و شستشوی مبل در منزل داشتید، فرم بالا را کامل بفرمایید. خدمات
                آنلاین قالیشویی روژین در تهران و حومه، کرج و حومه و تبریز انجام
                می شود و همچنین شایان ذکر است که با پر کردن فرم بالا ۲۰ % تخفیف
                می گیرید. تماس همکاران ما در اولین فرصت و اعزام سرویسکار به محل
                شما در کوتاه ترین زمان ممکن انجام می شود. تحویل فرش های ماشینی ۲
                روز کاری و تحویل فرش های دستبافت ۷ الی ۱۰ روز کاری زمان می برد.
                اگر از خدمات شستشوی فرش و مبل در محل استفاده کنید، بین بازه
                زمانی ۹ صبح الی ۱۶ عصر، سرویسکار در محل شما حاضر می شود. تمام
                خدمات کارخانه قالیشویی روژین شامل گارانتی و ضمانت نامه می باشد.
              </div>
            </div>
            <div className={styles.contactPhoneNumber}>
              <FontAwesomeIcon icon={faPhone} />
              <div>
                شماره تلفن سفارش:{" "}
                {Array.isArray(settings?.data) && settings.data.length > 0 && (
                  <>{settings.data[settings.data.length - 1].phone}</>
                )}
              </div>
            </div>
          </Col>
          <Col xs={12} md={6}>
            <OrderForm />
          </Col>
        </Row>
      </Container>
    </OtherPageLayout>
  );
}
