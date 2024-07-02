import { Col, Container, Row } from "react-bootstrap";
import Header from "../components/header/header";
import OtherPageLayout from "../components/other-pages-layout/_layout";
import styles from "./branches.module.scss";
import BranchesCard from "../components/branches-card";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    template: "%s | قالی شویی روژین",
    default: "شعبات",
  },
  description: "شعبات قالی شویی روژین",
  metadataBase: new URL("https://rozhincarpet.com"),
};
export default function branches() {
  return (
    <OtherPageLayout>
      <Container>
        <Row>
          <div className={styles.branchesWrapper}>
            <Header headerTitle="شعبات قالی شویی روژین" />
          </div>
          <div className={styles.subtitle}>
            برای تماس با قالیشویی روژین و اطلاع از سرویس ها با نزدیکترین شعبه
            خود یا خط چهاررقمی تماس حاصل فرمایید. هر گونه خدمات از جمله شستشوی
            فرش،ترمیم و رفو و خشکشویی مبلمان شامل گارانتی و ضمانت ۱۰ روزه می
            باشد. همچنین در نظر داشته باشید که قالیشویی روژین همه روزه حتی
            روزهای تعطیل از ساعت ۷:۳۰ صبح الی ۲۱:۳۰ شب پاسخگو شما مشتریان عزیز
            می باشد. کارخانه قالیشویی روژین بهترین و مجهزترین قالی شویی در
            تهران، البرز (کرج) و تبریز، با پوشش سراسری از غرب تا شرق در خدمت
            شماست.
          </div>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((item) => (
            <Col xs={6} md={4} lg={3} key={`branch-${item}`}>
              <BranchesCard />
            </Col>
          ))}
        </Row>
        <div className={styles.subtitle}>
          قالیشویی روژین در سراسر تهران و حومه آماده خدمات رسانی می باشد. اگر
          شعبه موردنظر خود را پیدا نکردید با شماره چهار رقمی ۴۷۰۴-۰۲۱ تماس
          بگیرید. شایان ذکر است که تمام شعبه به صورت یکپارچه با هم در ارتباط
          هستند و هیچ تفاوتی با یک دیگر ندارند. اینکه محل زندگی شما کدام منطقه
          است هیچ تاثیری در روند ارائه خدمات و هزینه ندارد. همچنین برای دریافت
          ۲۰ درصد تخفیف روی شستشوی فرش خود می توانید فرم سفارش آنلاین قالیشویی
          روژین را پر کنید و منتظر تماس کارشناسان ما باشید.
        </div>
      </Container>
    </OtherPageLayout>
  );
}
