import Image from "next/image";
import { Col, Container, Row } from "react-bootstrap";
import styles from "./galleries.module.scss";
import { Gallery } from "@prisma/client";
import OtherPageLayout from "@/app/components/other-pages-layout/_layout";
import { Metadata } from "next";
import Header from "@/app/components/header/header";
export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "گالری - قالی شویی روژین",
};
export default async function Galleries() {
  const galleries = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/client/galleries`,
    { next: { revalidate: 1 } }
  ).then((res) => res.json());
  return (
    <OtherPageLayout>
      <Container>
        <div className={styles.carouselWrapper}>
          <Row>
            <Col xs={12} md={12}>
              <Header headerTitle="گالری تصاویر قالی شویی روژین" />
              <div className={styles.rtl}>
                <Row>
                  {galleries.data.map((item: Gallery) => (
                    <Col xs={6} md={3} key={`gallery-${item.id}`}>
                      <div className={styles.imageGallery}>
                        <a
                          href={`/uploads/galleries/${item.image}`}
                          target="_blank"
                        >
                          <div className={styles.overlayIcon}>{item.title}</div>
                          {item.image.indexOf(".mp4") >= 0 ? (
                            <video controls className={styles.bgColorVideo}>
                              <source
                                src={`${process.env.NEXT_PUBLIC_IMAGE}/uploads/galleries/${item.image}`}
                                type="video/mp4"
                              />
                            </video>
                          ) : (
                            <Image
                              className={styles.bgColorVideo}
                              src={`/uploads/galleries/${item.image}`}
                              width={200}
                              height={200}
                              alt={"قالی شویی روژین"}
                            />
                          )}
                        </a>
                      </div>
                    </Col>
                  ))}
                </Row>
              </div>
            </Col>
          </Row>
        </div>
      </Container>
    </OtherPageLayout>
  );
}
