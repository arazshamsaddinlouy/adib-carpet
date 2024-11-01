import { Col, Container, Row } from "react-bootstrap";
import ArticleCard from "../../components/article-card";
import { Article } from "@prisma/client";
import styles from "./home-articles.module.scss";
import Header from "../header/header";
export default async function HomeArticles() {
  const articles = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/client/articles`,
    { next: { revalidate: 1 } }
  ).then((res) => res.json());
  return (
    <Container>
      <Header headerTitle="آخرین مقالات" />
      <Row className={styles.rtl}>
        {(articles?.data.slice(0, 4) || []).map((item: Article) => (
          <Col xs={12} md={4} lg={3} key={`article-${item.id}`}>
            <ArticleCard article={item} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}
