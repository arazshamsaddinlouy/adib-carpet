import { faBell } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Header from "../header/header";
import styles from "./home-intro.module.scss";
import { Col, Container, Row } from "react-bootstrap";
import HomeCard from "../home-card";
import rishe from "../../assets/images/rishe.png";
import farsh from "../../assets/images/farsh.png";
import rofoo from "../../assets/images/rofoo.png";
import mobl from "../../assets/images/mobl.png";
export default function HomeIntro() {
  return (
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
          خدمات قالیشویی ما در تهران، تمامی مناطق شهر را پوشش می‌دهد و شامل
          خدمات تخصصی قالیشویی و مبل‌شویی است. ما در مناطقی مانند **قالیشویی
          صادقیه**، **قالیشویی شمال تهران**، **قالیشویی سعادت آباد** و
          **قالیشویی شرق تهران** با بهترین کیفیت و قیمت‌های مناسب ارائه خدمت
          می‌کنیم. همچنین خدمات **مبل شویی در تهران** و **قالیشویی در تهران** با
          استفاده از دستگاه‌های پیشرفته و مواد شوینده مخصوص برای پاک‌سازی انواع
          فرش و مبلمان، در دسترس است.
          <br />
          برای ساکنین محله‌های خاص مانند **قالیشویی نیاوران**، **قالیشویی
          ولنجک**، **قالیشویی زعفرانیه** و **قالیشویی قیطریه**، خدمات VIP
          قالیشویی ارائه می‌شود تا فرش‌ها با بهترین روش‌های شستشو تمیز شوند.
          همچنین در مناطقی مانند **قالیشویی پونک**، **قالیشویی شهرک غرب**،
          **قالیشویی ستارخان** و **قالیشویی غرب تهران**، خدمات شستشو با زمانبندی
          سریع و قیمت‌های رقابتی انجام می‌شود.
          <br />
          ما به عنوان یکی از **بهترین قالیشویی‌های تهران** و **قالیشویی‌های
          ارزان شرق تهران**، سعی داریم خدمات با کیفیت را در تمامی مناطق شهر
          ارائه دهیم. مشتریان محترم می‌توانند با سفارش آنلاین از خدمات
          **قالیشویی در محل تهران** بهره‌مند شوند و به راحتی فرش‌های خود را بدون
          نیاز به جابجایی تمیز کنند. همچنین **مبل شویی در منزل** به خصوص در
          مناطق **غرب تهران** و **شرق تهران** یکی دیگر از خدمات محبوب ماست که با
          استفاده از تجهیزات مدرن انجام می‌شود. برای کسب اطلاعات بیشتر و ثبت
          سفارش با شماره‌های **قالیشویی غرب تهران** و یا **قالیشویی تهرانپارس**
          تماس بگیرید و یا از خدمات آنلاین ما استفاده کنید تا تجربه‌ای رضایت‌بخش
          از شستشوی فرش و مبل در خانه یا محل کار خود داشته باشید.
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
    </Container>
  );
}
