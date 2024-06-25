import { Col, Container, Row } from "react-bootstrap";
import Header from "../components/header/header";
import OtherPageLayout from "../components/other-pages-layout/_layout";

export default function articles() {
  return (
    <OtherPageLayout>
      <Header headerTitle="مقالات" />
      <Container>
        <Row>
          <Col xs={6} md={4} lg={3}></Col>
        </Row>
      </Container>
    </OtherPageLayout>
  );
}
