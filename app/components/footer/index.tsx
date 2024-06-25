import { Col, Container, Row } from "react-bootstrap";
import styles from "./footer.module.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhone,
  faEnvelope,
  faLocation,
  faClock,
  faSms,
  faCircle,
} from "@fortawesome/free-solid-svg-icons";

export default function Footer() {
  return (
    <div className={styles.footer}>
      <div className={styles.footerWrapper}>
        <Container className={styles.footerContainer}>
          <Row>
            <Col xs={12} md={4}>
              <div className={styles.footerTitle}>
                اطلاعات تماس <span className={styles.leftIcon} />
              </div>
              <ul className={styles.footerList}>
                <li>
                  <FontAwesomeIcon icon={faPhone} />{" "}
                  <span className={styles.footerContent}>
                    شماره تماس : 021 - 3322
                  </span>
                </li>
                <li>
                  <FontAwesomeIcon icon={faEnvelope} />{" "}
                  <span className={styles.footerContent}>
                    پست الکترونیک : araz.shamsaddin@gmail.com
                  </span>
                </li>
                <li>
                  <FontAwesomeIcon icon={faClock} />{" "}
                  <span className={styles.footerContent}>
                    ساعات کاری:
                    <span>شنبه تا ۵ شنبه ۷ الی ۲۳</span> ::
                    <span> جمعه ها ۷ الی ۲۱:۳۰ </span>
                  </span>
                </li>
                <li>
                  <FontAwesomeIcon icon={faLocation} />{" "}
                  <span className={styles.footerContent}>
                    آدرس : شهریار - خیابان فلان - نبش فلان
                  </span>
                </li>
                <li>
                  <FontAwesomeIcon icon={faSms} />{" "}
                  <span className={styles.footerContent}>
                    شماره پیامک : ۲۲۱۲۳
                  </span>
                </li>
              </ul>
            </Col>
            <Col xs={12} md={4}>
              <div className={styles.footerTitle}>
                درباره کارخانه روژین
                <span className={styles.leftIcon} />
              </div>
              <ul className={styles.footerList}>
                <li>
                  <FontAwesomeIcon icon={faCircle} />{" "}
                  <span className={styles.footerContent}>درباره کارخانه</span>
                </li>
                <li>
                  <FontAwesomeIcon icon={faCircle} />{" "}
                  <span className={styles.footerContent}>ثبت سفارش</span>
                </li>
                <li>
                  <FontAwesomeIcon icon={faCircle} />{" "}
                  <span className={styles.footerContent}>خدمات</span>
                </li>
                <li>
                  <FontAwesomeIcon icon={faCircle} />{" "}
                  <span className={styles.footerContent}>مقالات</span>
                </li>
              </ul>
            </Col>
            <Col xs={12} md={4}></Col>
          </Row>
        </Container>
      </div>
    </div>
  );
}
