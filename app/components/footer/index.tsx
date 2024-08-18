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
import Link from "next/link";

export default async function Footer() {
  const settings = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/client/settings`
  ).then((res) => res.json());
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
                    شماره تماس :
                    {Array.isArray(settings?.data) &&
                      settings.data.length > 0 && (
                        <>{settings.data[settings.data.length - 1].phone}</>
                      )}
                  </span>
                </li>
                <li>
                  <FontAwesomeIcon icon={faEnvelope} />{" "}
                  <span className={styles.footerContent}>
                    پست الکترونیک :{" "}
                    {Array.isArray(settings?.data) &&
                      settings.data.length > 0 && (
                        <>{settings.data[settings.data.length - 1].email}</>
                      )}
                  </span>
                </li>
                <li>
                  <FontAwesomeIcon icon={faClock} />{" "}
                  <span className={styles.footerContent}>
                    ساعات کاری:
                    {Array.isArray(settings?.data) &&
                      settings.data.length > 0 && (
                        <>
                          {settings.data[settings.data.length - 1].workingHours}
                        </>
                      )}
                  </span>
                </li>
                <li>
                  <FontAwesomeIcon icon={faLocation} />{" "}
                  <span className={styles.footerContent}>
                    {Array.isArray(settings?.data) &&
                      settings.data.length > 0 && (
                        <>{settings.data[settings.data.length - 1].address}</>
                      )}
                  </span>
                </li>
                <li>
                  <FontAwesomeIcon icon={faSms} />{" "}
                  <span className={styles.footerContent}>
                    {Array.isArray(settings?.data) &&
                      settings.data.length > 0 && (
                        <>
                          شماره پیامک :{" "}
                          {settings.data[settings.data.length - 1].smsNumber}
                        </>
                      )}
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
                  <Link href={"/about"}>
                    <FontAwesomeIcon icon={faCircle} />{" "}
                    <span className={styles.footerContent}>درباره کارخانه</span>
                  </Link>
                </li>
                <li>
                  <Link href={"/order"}>
                    <FontAwesomeIcon icon={faCircle} />{" "}
                    <span className={styles.footerContent}>ثبت سفارش</span>
                  </Link>
                </li>
                <li>
                  <Link href={"/services"}>
                    <FontAwesomeIcon icon={faCircle} />{" "}
                    <span className={styles.footerContent}>خدمات</span>
                  </Link>
                </li>
                <li>
                  <Link href={"/articles"}>
                    <FontAwesomeIcon icon={faCircle} />{" "}
                    <span className={styles.footerContent}>مقالات</span>
                  </Link>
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
