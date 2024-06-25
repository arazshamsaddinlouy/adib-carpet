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
          کارخانه قالیشویی روژین بزرگترین و مجهزترین قالی شویی، با استفاده از
          بهترین مواد شوینده و دستگاه های قالیشویی روز دنیا، بهترین خدمات رسانی
          را برای مشتریان فراهم کرده است. کارخانه قالیشویی روژین قدیمی ترین
          قالیشویی مجاز تهران است. کارخانه قالیشویی روژین در سال۱۳۴۰ تاسیس شده
          است. قالیشویی روژین با بیش از ۶۰ سال سابقه درخشان در امر شستشوی انواع
          فرش های های دستباف و ماشینی، بالاترین کیفیت و رضایت را در سراسر تهران
          و البرز و تبریز جلب نموده است.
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
