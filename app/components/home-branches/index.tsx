import { Col, Container, Row } from "react-bootstrap";
import Link from "next/link";
import styles from "./home-branches.module.scss";
import HomeBranchCard from "../home-branch-card";
import north from "./north.webp";
import east from "./east.jpg";
import south from "./south.jpg";
import west from "./west.jpg";
import Header from "../header/header";

export default function HomeBranches() {
  return (
    <div>
      <Container>
        <Header headerTitle="شعب قالی شویی روژین" />
        <Row>
          <Col xs={12} md={9}>
            <Row>
              <Col xs={6} md={3}>
                <HomeBranchCard
                  label="شعبه شمال تهران"
                  phone="02144765277"
                  image={north}
                />
              </Col>
              <Col xs={6} md={3}>
                <HomeBranchCard
                  label="شعبه شرق تهران"
                  phone="02166554687"
                  image={east}
                />
              </Col>
              <Col xs={6} md={3}>
                <HomeBranchCard
                  label="شعبه غرب تهران"
                  phone="02144495092"
                  image={west}
                />
              </Col>
              <Col xs={6} md={3}>
                <HomeBranchCard
                  label="شعبه جنوب تهران"
                  phone="02144765277"
                  image={south}
                />
              </Col>
            </Row>
          </Col>
          <Col xs={12} md={3}>
            <div className={styles.salesBox}>
              <div className={styles.specialSale}>۲۰٪ تخفیف ویژه</div>
              <div className={styles.specialSaleSubtitle}>
                برای متقاضیانی که از سایت ثبت سفارش کنند
              </div>
              <div className={styles.submitOrder}>
                <Link href={"/order"}>ثبت سفارش</Link>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
