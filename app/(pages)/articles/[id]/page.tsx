import OtherPageLayout from "@/app/components/other-pages-layout/_layout";
import styles from "./article-details.module.scss";
import Header from "@/app/components/header/header";
import { Col, Container, Row } from "react-bootstrap";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendar, faEye } from "@fortawesome/free-solid-svg-icons";
export default async function ArticleDetails({
  params,
}: {
  params: { id: string };
}) {
  const { id } = params;
  const { data: article } = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/client/articles`,
    {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id: id }),
    }
  ).then((res) => res.json());
  return (
    <OtherPageLayout>
      <Header headerTitle={article.title} />
      <Container>
        <Row>
          <Col xs={12}>
            <div className={styles.imageWrapper}>
              <div className={styles.imageHolder}>
                <Image
                  src={`/uploads/articles/${article.image}`}
                  width={800}
                  height={200}
                  alt={article.title}
                />
              </div>
              <ul className={styles.moreInfo}>
                <li>
                  <FontAwesomeIcon icon={faCalendar} /> ۲۲ اردیبهشت ۱۴۰۳
                </li>
                <li>
                  <FontAwesomeIcon icon={faEye} /> ۱۲۰۰ بازدید
                </li>
              </ul>
            </div>
            <h1 className={styles.header}>{article.title}</h1>
            <div className={styles.content}>
              <p>{article.content}</p>
            </div>
          </Col>
        </Row>
      </Container>
    </OtherPageLayout>
  );
}
