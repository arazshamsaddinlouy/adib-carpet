import Image from "next/image";
import { Col, Container, Row } from "react-bootstrap";
import styles from "./home-gallery.module.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeftLong } from "@fortawesome/free-solid-svg-icons";
import gallery from "../../assets/images/gallery.jpg";
import galleryIcon from "../../assets/images/gallery-icon.png";
import Link from "next/link";
export default function HomeGallery() {
  return (
    <Container>
      <div className={styles.carouselWrapper}>
        <Row>
          <Col xs={12} md={9}>
            <Row>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                <Col xs={6} md={3} key={`gallery-${item}`}>
                  <div className={styles.imageGallery} key={`gallery-${item}`}>
                    <div className={styles.overlayIcon}>قالی شویی مشتری</div>
                    <Image src={gallery} alt={"قالی شویی روژین"} />
                  </div>
                </Col>
              ))}
            </Row>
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
