import { Col, Container, Row } from "react-bootstrap";
import styles from "./main-header.module.scss";
import person from "../../assets/images/person.png";
import Image from "next/image";

export default function MainHeader() {
  return (
    <div className={styles.mainHeader}>
      <div className={styles.circleOne}></div>
      <div className={styles.circleTwo}></div>
      <div className={styles.circleThree}></div>
      <Container>
        <Row className={styles.rowHeaderReverse}>
          <Col xs={12} md={6}>
            <div className={styles.webTitle}>
              <div className={styles.personInfo}>
                <Image src={person} alt={"قالی شویی روژین"} height={600} />
              </div>
              <span className={styles.webTitleInfo}>
                قالی های خود را در اسرع وقت شستشو دهید!
              </span>
              <h1 className={styles.webTitleHeader}>
                شرکت قالی شویی
                <br />
                <span>روژین</span> با ۲۰ سال سابقه
              </h1>
              <p className={styles.moreInfo}>
                شرکت قالی شویی روژین با بیش از ۲۰ سال سابقه در زمینه قالیشویی و
                بیش از ۱۰۰ هزار پروژه موفق آماده خدمت رسانی به شما مشتریان عزیز
                میباشد. با پر کردن فرم روبرو میتوانید متخصصان ما را در اسرع وقت
                آگاه و منتظر تماس پشتیبانی باشید.
              </p>
            </div>
          </Col>
          <Col xs={12} md={6}>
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
      <div className={styles.headerBuildingItem}></div>
    </div>
  );
}
