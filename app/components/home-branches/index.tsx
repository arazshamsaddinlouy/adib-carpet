import { Col, Container, Row } from "react-bootstrap";
import styles from "./home-branches.module.scss";
import HomeBranchCard from "../home-branch-card";
import north from "./north.webp";

export default function HomeBranches() {
  return (
    <div>
      <Container>
        <Row>
          <Col xs={12} md={3}></Col>
          <Col xs={12} md={9}>
            <Row>
              <Col xs={6}>
                <HomeBranchCard
                  label="شعبه شمال تهران"
                  phone="02144765277"
                  image={north}
                />
              </Col>
              <Col xs={6}></Col>
              <Col xs={6}></Col>
              <Col xs={6}></Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
