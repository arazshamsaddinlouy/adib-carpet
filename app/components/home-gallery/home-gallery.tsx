"use client";

import Image from "next/image";
import { Col, Container, Row } from "react-bootstrap";
import styles from "./home-gallery.module.scss";
import galleryIcon from "../../assets/images/gallery-icon.png";
import { Gallery } from "@prisma/client";
import { useEffect, useState } from "react";
import ModalComponent from "../modal/gallery-modal";
import Link from "next/link";
export default function HomeGallery() {
  const [selectedImage, setSelectedImage] = useState<Gallery | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [images, setImages] = useState<Gallery[]>([]);

  useEffect(() => {
    async function fetchData() {
      const { data: galleries } = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/client/galleries`,
        { next: { revalidate: 1 } }
      ).then((res) => res.json());
      setImages(galleries);
    }
    fetchData();
  }, []);
  const handleCloseModal = () => {
    setSelectedImage(null);
  };
  const handleNext = () => {
    const nextIndex =
      selectedIndex === images.length - 1 ? 0 : selectedIndex + 1;
    setSelectedImage(images[nextIndex]);
    setSelectedIndex(nextIndex);
  };

  const handlePrev = () => {
    const prevIndex =
      selectedIndex === 0 ? images.length - 1 : selectedIndex - 1;
    setSelectedImage(images[prevIndex]);
    setSelectedIndex(prevIndex);
  };
  const handleOnClicked = (item: Gallery, index: number) => {
    setSelectedImage(item);
    setSelectedIndex(index);
  };
  return (
    <Container>
      <div className={styles.carouselWrapper}>
        <Row>
          <Col xs={12} md={9}>
            <div className={styles.rtl}>
              <Row>
                {(images.slice(0, 8) || []).map(
                  (item: Gallery, index: number) => (
                    <Col xs={6} md={3} key={`gallery-${item.id}`}>
                      <div
                        className={styles.imageGallery}
                        onClick={() => handleOnClicked(item, index)}
                      >
                        <div className={styles.overlayIcon}>{item.title}</div>
                        {item.image.indexOf(".mp4") >= 0 ? (
                          <video
                            width="203"
                            height="178"
                            controls
                            className={styles.bgColorVideo}
                          >
                            <source
                              src={`${process.env.NEXT_PUBLIC_IMAGE}/uploads/galleries/${item.image}`}
                              type="video/mp4"
                            />
                          </video>
                        ) : (
                          <Image
                            src={`${process.env.NEXT_PUBLIC_IMAGE}/uploads/galleries/${item.image}`}
                            width={200}
                            height={200}
                            alt={"قالی شویی روژین"}
                          />
                        )}
                      </div>
                    </Col>
                  )
                )}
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
                  <Link href={"/galleries"}>همه تصاویر</Link>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </div>{" "}
      {selectedImage && (
        <ModalComponent
          images={images}
          selectedImage={selectedImage}
          onClose={handleCloseModal}
          onNext={handleNext}
          onPrev={handlePrev}
          selectedIndex={selectedIndex}
        />
      )}
    </Container>
  );
}
