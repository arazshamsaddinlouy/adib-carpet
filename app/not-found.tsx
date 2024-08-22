import OtherPageLayout from "./components/other-pages-layout/_layout";
import notFoundImage from "./assets/images/not-found.svg";
import Image from "next/image";
import styles from "./page.module.scss";
import Link from "next/link";
import { ArrowLeftOutlined } from "@ant-design/icons";

export const dynamic = "force-dynamic";
export default function Custom404() {
  return (
    <OtherPageLayout>
      <div className={styles.notFoundWrapper}>
        <Image
          className={styles.notFoundImage}
          src={notFoundImage}
          width={600}
          height={400}
          alt={"یافت نشد"}
        />
        <div className={styles.notFoundTitle}>صفحه مورد نظر یافت نشد!</div>
        <div className={styles.linkToPage}>
          <Link href="/">
            <ArrowLeftOutlined className={styles.arrowForLink} />
            بازگشت به صفحه اصلی
          </Link>
        </div>
      </div>
    </OtherPageLayout>
  );
}
