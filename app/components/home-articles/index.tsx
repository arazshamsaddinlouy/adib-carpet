import { Col, Container, Row } from "react-bootstrap";
import styles from "./home-articles.module.scss";
import { Article } from "@prisma/client";
import ArticleCard from "../article-card";
import Header from "../header/header";
export default async function HomeArticles() {
  const { data } = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/client/settings`,
    { next: { revalidate: 1 } }
  ).then((res) => res.json());

  return (
    <Container>
      <Row>
        <Col xs={12}>
          <Header headerTitle="مقالات" />
        </Col>
      </Row>
      <Row className={styles.rtl}>
        {(data || []).slice(0, 4).map((item: Article) => (
          <Col xs={12} md={4} lg={3} key={`article-${item.id}`}>
            <ArticleCard article={item} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}
