"use client";
import { Col, Container, Row } from "react-bootstrap";
import Image from "next/image";
import MainHeader from "./components/main-header/MainHeader";
import Navbar from "./components/navbar";
import styles from "./page.module.scss";
import Header from "./components/header/header";
import HomeCard from "./components/home-card";
import rishe from "./assets/images/rishe.png";
import farsh from "./assets/images/farsh.png";
import rofoo from "./assets/images/rofoo.png";
import mobl from "./assets/images/mobl.png";
import carpet from "./assets/images/carpet.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBell, faArrowLeftLong } from "@fortawesome/free-solid-svg-icons";
import ghaliShooyi from "./assets/images/ghalishooi.jpeg";
import gallery from "./assets/images/gallery.jpg";
import galleryIcon from "./assets/images/gallery-icon.png";
import Link from "next/link";
import Footer from "./components/footer";

export default function Home() {
  return (
    <>
      <main className={styles.main}>
        <Navbar />
        <MainHeader />
        <Container>
          <div className={styles.headerContainer}>
            <div className={styles.leftBell}>
              <FontAwesomeIcon icon={faBell} color="#fff" />
            </div>
            <div className={styles.rightBell}>
              <FontAwesomeIcon icon={faBell} color="#fff" />
            </div>
            <Header headerTitle="قالیشویی روژین بزرگترین و مجهزترین کارخانه قالی شویی" />
            <p className={styles.contentForIntro}>
              کارخانه قالیشویی روژین بزرگترین و مجهزترین قالی شویی، با استفاده
              از بهترین مواد شوینده و دستگاه های قالیشویی روز دنیا، بهترین خدمات
              رسانی را برای مشتریان فراهم کرده است. کارخانه قالیشویی روژین قدیمی
              ترین قالیشویی مجاز تهران است. کارخانه قالیشویی روژین در سال۱۳۴۰
              تاسیس شده است. قالیشویی روژین با بیش از ۶۰ سال سابقه درخشان در امر
              شستشوی انواع فرش های های دستباف و ماشینی، بالاترین کیفیت و رضایت
              را در سراسر تهران و البرز و تبریز جلب نموده است.
            </p>
          </div>
          <Row className={styles.rowForCards}>
            <Col xs={6} md={3}>
              <HomeCard
                icon={rishe}
                title={"خدمات ریشه"}
                subtitle={"ریشه بافی، شیرازه بافی، چرم دوزی و کاور ریشه"}
              />
            </Col>
            <Col xs={6} md={3}>
              <HomeCard
                icon={mobl}
                title={"خشکشویی مبلمان"}
                subtitle={"خشکشویی مبلمان،خوشخواب، صندلی، فرش وموکت"}
              />
            </Col>
            <Col xs={6} md={3}>
              <HomeCard
                icon={farsh}
                title={"شستشوی فرش"}
                subtitle={"شستشوی انواع فرش ماشینی و دستبافت، موکت"}
              />
            </Col>
            <Col xs={6} md={3}>
              <HomeCard
                icon={rofoo}
                title={"ترمیم و رفوگری"}
                subtitle={"ترمیم و رفوگری فرش دستبافت وماشینی، رنگرزی"}
              />
            </Col>
          </Row>
          <div className={styles.headerContainer}>
            <div className={styles.circleMiddleOne} />
            <div className={styles.circleMiddleTwo} />
            <Header headerTitle="کارخانه قالیشویی روژین" />
            <p className={styles.contentForIntro}>
              کارخانه قالیشویی روژین با بهره گیری از روش های شستشوی مخصوص هر فرش
              و همچنین خبره ترین کارکنان، بهترین خدمات جهت خدمت رسانی به مردم
              فراهم آورده است. همچنین یکی از برترین و معتبرترین کارخانه های
              شستشوی فرش در ایران و جهان می باشد که تمامی مراحل شستشوی فرش شما
              را بدون عیب و نقص انجام میدهد.
            </p>
          </div>
          <div className={styles.boxForContent}>
            <div className={styles.listOfItems}>
              <ul>
                <li>
                  استفاده از بهترین شوینده های درجه یک و نانوشویی ( برای اولین
                  بار در شستشوی فرش)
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
          <div className={`${styles.boxForContent} ${styles.boxReverse}`}>
            <div className={styles.listOfItems}>
              <p className={styles.contentForIntroFullRight}>
                دیب از بهترین شوینده ها و با فرمولاسیون خاص بهره میگیرد. تمامی
                فرش ها در سالن های شستشوی مربوطه در دستگاه های مناسب شسته می
                شوند. بعد از شستشوی فرش، آب فرش ها توسط دستگاه های آبگیری، تا حد
                امکان گرفته می شود.
                <br />
                خشک کردن فرش ها پس از قالیشویی، در گرمخانه مجهز به موتور های
                توربو انجام می شود. و پس از شستشوی فرش ها در محیط باز خشک نمی
                شوند تا از آلودگی محیطی به دور باشند. شرایط محیطی بر روند خشک
                شدن فرش ها تاثیر گذار نیست به همین سبب علت تحویل دادن فرش ها در
                روژین ۲ روز کاری می باشد.
                <br />
                سرویس های قالیشویی و خشکشویی حتی در ایام تعطیل نیز فعال می
                باشند.
              </p>
            </div>
            <div className={styles.imageForContentBox}>
              <div className={styles.hoverImage} />
              <Image src={ghaliShooyi} alt={"قالی شویی روژین"} width={520} />
            </div>
          </div>
          <Row>
            <Col xs={12} md={12}>
              <Header headerTitle="قیمت خدمات" />
              <p className={styles.contentForIntro}>
                قیمت ها بدون تخفیف میباشد
              </p>
              <table className={styles.tablePrice}>
                <thead>
                  <tr>
                    <th>ردیف</th>
                    <th>نوع شستشو</th>
                    <th>قیمت (به تومان)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>۱</td>
                    <td>شستشوی عادی فرش ماشینی </td>
                    <td>متری ۳۰,۰۰۰</td>
                  </tr>
                  <tr>
                    <td>۲</td>
                    <td>شستشوی های درجه یک، اعلاشویی و لکبرداری فرش ماشینی </td>
                    <td>بازدید با توافق طرفین طبق قرارداد فی مابین</td>
                  </tr>
                  <tr>
                    <td>۳</td>
                    <td>شستشوی عادی فرش ماشینی </td>
                    <td>متری ۳۰,۰۰۰</td>
                  </tr>
                  <tr>
                    <td>۴</td>
                    <td>شستشوی معمولی فرش دستباف </td>
                    <td>متری ۴۴,۰۰۰</td>
                  </tr>
                  <tr>
                    <td>۵</td>
                    <td>شستشوی های درجه یک، اعلاشویی و لکبرداری فرش دستباف </td>
                    <td>بازدید با توافق طرفین طبق قرارداد فی مابین</td>
                  </tr>{" "}
                  <tr>
                    <td>۶</td>
                    <td>شستشوی معمولی موکت (جدا از زمین) </td>
                    <td>متری ۲۵,۰۰۰</td>
                  </tr>
                </tbody>
              </table>
            </Col>
          </Row>
          <div className={styles.carouselWrapper}>
            <Row>
              <Col xs={12} md={9}>
                <Row>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                    <Col xs={4} md={3}>
                      <div
                        className={styles.imageGallery}
                        key={`gallery-${item}`}
                      >
                        <div className={styles.overlayIcon}>
                          قالی شویی مشتری
                        </div>
                        <Image src={gallery} alt={"قالی شویی روژین"} />
                      </div>
                    </Col>
                  ))}
                </Row>
              </Col>
              <Col xs={12} md={3}>
                <div className={styles.galleryLabel}>
                  <div className={styles.galleryLabelText}>
                    <div className={styles.galleryIcon}>
                      <Image src={galleryIcon} alt={"ایکن گالری"} width={150} />
                    </div>
                    <div className={styles.galleryText}>گالری تصاویر</div>
                    <div className={styles.allImages}>
                      <Link href={"/"}>
                        آرشیو <FontAwesomeIcon icon={faArrowLeftLong} />
                      </Link>
                    </div>
                  </div>
                </div>
              </Col>
            </Row>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
