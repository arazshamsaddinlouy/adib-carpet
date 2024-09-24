import { Col, Container, Row } from "react-bootstrap";
import styles from "./home-branches.module.scss";
import BranchesCard from "../branches-card";
import { Contact } from "@prisma/client";
import Header from "../header/header";
export default async function HomeBranches() {
  const { data } = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/client/branches`,
    { next: { revalidate: 1 } }
  ).then((res) => res.json());
  return (
    <div className={styles.rtl}>
      <Container>
        <Row>
          <Col xs={12}>
            <Header headerTitle="شعبات" />
          </Col>
        </Row>
        <Row>
          {(data || []).slice(0, 4).map((item: Contact) => (
            <Col xs={6} md={4} lg={3} key={`branch-${item.id}`}>
              <BranchesCard contact={item} />
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
}
