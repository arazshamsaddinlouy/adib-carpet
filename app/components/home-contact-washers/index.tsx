import { Container, Row, Col } from "react-bootstrap";
import styles from "./home-contact-washers.module.scss";
import Header from "../header/header";
export default function HomeContactWashers() {
  return (
    <Container>
      <Header headerTitle="تماس با شوینده های مختلف" />
      <Row>
        <Col xs={12} md={6} lg={3}>
          <div className={styles.farsh}>
            <a href="tel:09129363094" target="_blank">
              <div className={styles.textDisplay}>فرش شویی</div>
            </a>
          </div>
        </Col>
        <Col xs={12} md={6} lg={3}>
          <div className={styles.mobl}>
            <a href="tel:09129363094" target="_blank">
              <div className={styles.textDisplay}>مبل شویی</div>
            </a>
          </div>
        </Col>
        <Col xs={12} md={6} lg={3}>
          <div className={styles.parde}>
            <a href="tel:09129363094" target="_blank">
              <div className={styles.textDisplay}>پرده شویی</div>
            </a>
          </div>
        </Col>
        <Col xs={12} md={6} lg={3}>
          <div className={styles.moket}>
            <a href="tel:09129363094" target="_blank">
              <div className={styles.textDisplay}>موکت شویی</div>
            </a>
          </div>
        </Col>
      </Row>
    </Container>
  );
}
