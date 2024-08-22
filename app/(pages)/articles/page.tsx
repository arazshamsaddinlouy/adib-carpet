import { Col, Container, Row } from "react-bootstrap";
import Header from "../../components/header/header";
import OtherPageLayout from "../../components/other-pages-layout/_layout";
import ArticleCard from "../../components/article-card";
import { Article } from "@prisma/client";
import styles from "./articles.module.scss";
import { Metadata } from "next";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "مقالات - قالی شویی روژین",
};

export default async function articles() {
  const articles = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/client/articles`,
    { next: { revalidate: 1 } }
  ).then((res) => res.json());
  return (
    <OtherPageLayout>
      <Header headerTitle="مقالات" />
      <Container>
        <Row className={styles.rtl}>
          {(articles?.data || []).map((item: Article) => (
            <Col xs={12} md={4} lg={3} key={`article-${item.id}`}>
              <ArticleCard article={item} />
            </Col>
          ))}
        </Row>
      </Container>
    </OtherPageLayout>
  );
}
