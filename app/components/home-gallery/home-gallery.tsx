import Image from "next/image";
import { Col, Container, Row } from "react-bootstrap";
import styles from "./home-gallery.module.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeftLong } from "@fortawesome/free-solid-svg-icons";
import galleryIcon from "../../assets/images/gallery-icon.png";
import Link from "next/link";
import { Gallery } from "@prisma/client";
export default async function HomeGallery() {
  const { data: galleries } = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/client/galleries`
  ).then((res) => res.json());
  return (
    <Container>
      <div className={styles.carouselWrapper}>
        <Row>
          <Col xs={12} md={9}>
            <div className={styles.rtl}>
              <Row>
                {(galleries || []).map((item: Gallery) => (
                  <Col xs={6} md={3} key={`gallery-${item.id}`}>
                    <div className={styles.imageGallery}>
                      <div className={styles.overlayIcon}>{item.title}</div>
                      <Image
                        src={`/uploads/galleries/${item.image}`}
                        width={200}
                        height={200}
                        alt={"قالی شویی روژین"}
                      />
                    </div>
                  </Col>
                ))}
              </Row>
            </div>
          </Col>
          <Col xs={12} md={3}>
            <div className={styles.galleryLabel}>
              <div className={styles.galleryLabelText}>
                <div className={styles.galleryIcon}>
                  <Image src={galleryIcon} alt={"ایکن گالری"} width={150} />
                </div>
                <div className={styles.galleryText}>گالری تصاویر</div>
                <div className={styles.allImages}>
                  <Link href={"/"}>
                    آرشیو <FontAwesomeIcon icon={faArrowLeftLong} />
                  </Link>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </div>
    </Container>
  );
}
