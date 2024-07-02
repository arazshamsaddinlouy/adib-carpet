import { Col, Container, Row } from "react-bootstrap";
import Header from "../components/header/header";
import OtherPageLayout from "../components/other-pages-layout/_layout";
import ArticleCard from "../components/article-card";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    template: "%s | قالی شویی روژین",
    default: "لیست مقالات",
  },
  description: "لیست مقالات قالی شویی روژین",
  metadataBase: new URL("https://rozhincarpet.com"),
};
export default function articles() {
  return (
    <OtherPageLayout>
      <Header headerTitle="مقالات" />
      <Container>
        <Row>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((item) => (
            <Col xs={6} md={4} lg={3} key={`article-${item}`}>
              <ArticleCard />
            </Col>
          ))}
        </Row>
      </Container>
    </OtherPageLayout>
  );
}
