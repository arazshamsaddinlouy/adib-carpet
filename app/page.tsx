"use client";
import { Col, Container, Row } from "react-bootstrap";
import MainHeader from "./components/main-header/MainHeader";
import Navbar from "./components/navbar";
import styles from "./page.module.scss";
import Header from "./components/header/header";
import HomeCard from "./components/home-card";
export default function Home() {
  return (
    <main className={styles.main}>
      <Navbar />
      <MainHeader />
      <Container>
        <Header headerTitle=" قالیشویی روژین بزرگترین و مجهزترین کارخانه قالی شویی" />
        <p className={styles.contentForIntro}>
          کارخانه قالیشویی روژین بزرگترین و مجهزترین قالی شویی، با استفاده از
          بهترین مواد شوینده و دستگاه های قالیشویی روز دنیا، بهترین خدمات رسانی
          را برای مشتریان فراهم کرده است. کارخانه قالیشویی ادیب قدیمی ترین
          قالیشویی مجاز تهران است. کارخانه قالیشویی ادیب در سال۱۳۴۰ تاسیس شده
          است. قالیشویی ادیب با بیش از ۶۰ سال سابقه درخشان در امر شستشوی انواع
          فرش های های دستباف و ماشینی، بالاترین کیفیت و رضایت را در سراسر تهران
          و البرز و تبریز جلب نموده است.
        </p>
        <Row>
          <Col xs={6} md={3}>
            <HomeCard
              title={"خدمات ریشه"}
              subtitle={"ریشه بافی، شیرازه بافی، چرم دوزی و کاور ریشه"}
            />
          </Col>
          <Col xs={6} md={3}>
            <HomeCard
              title={"خشکشویی مبلمان"}
              subtitle={"خشکشویی مبلمان،خوشخواب، صندلی، فرش وموکت"}
            />
          </Col>
          <Col xs={6} md={3}>
            <HomeCard
              title={"شستشوی فرش"}
              subtitle={"شستشوی انواع فرش ماشینی و دستبافت، موکت"}
            />
          </Col>
          <Col xs={6} md={3}>
            <HomeCard
              title={"ترمیم و رفوگری"}
              subtitle={"ترمیم و رفوگری فرش دستبافت وماشینی، رنگرزی"}
            />
          </Col>
        </Row>
      </Container>
    </main>
  );
}
