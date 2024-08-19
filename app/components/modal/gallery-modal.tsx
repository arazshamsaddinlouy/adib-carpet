import { Gallery } from "@prisma/client";
import Image from "next/image";
import styles from "./gallery-modal.module.scss";
import {
  CloseOutlined,
  ArrowLeftOutlined,
  ArrowRightOutlined,
} from "@ant-design/icons";
interface ModalProps {
  images: Gallery[];
  selectedImage: Gallery;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
  selectedIndex: number;
}

export default function ModalComponent({
  images,
  selectedImage,
  onClose,
  onNext,
  onPrev,
  selectedIndex,
}: ModalProps) {
  return (
    selectedImage && (
      <>
        <div className={styles.backdrop} onClick={onClose}></div>
        <div className={styles.lightbox}>
          <div className="max-w-screen-lg mx-4">
            <div className="bg-white px-4 pb-4">
              <div className="flex flex-row justify-between text-center items-center py-3">
                <button className={styles.closeBtn} onClick={onClose}>
                  <CloseOutlined />
                </button>
              </div>
              <div className="relative">
                <button className={styles.prevBtn} onClick={onPrev}>
                  <ArrowLeftOutlined />
                </button>

                <button className={styles.nextBtn} onClick={onNext}>
                  <ArrowRightOutlined />
                </button>

                <div className={styles.caption}>{selectedImage.title}</div>
                {selectedImage.image.indexOf(".mp4") >= 0 ? (
                  <video
                    width="600"
                    height="600"
                    controls
                    className={styles.bgColorVideo}
                  >
                    <source
                      src={`/uploads/galleries/${selectedImage.image}`}
                      type="video/mp4"
                    />
                  </video>
                ) : (
                  <Image
                    src={`/uploads/galleries/${selectedImage.image}`}
                    alt="Selected Image"
                    width={660}
                    height={600}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </>
    )
  );
}
