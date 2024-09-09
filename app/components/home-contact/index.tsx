import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styles from "./home-contact.module.scss";
import { faPhone } from "@fortawesome/free-solid-svg-icons";

export default async function HomeContact() {
  const { data } = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/client/settings`,
    { next: { revalidate: 1 } }
  ).then((res) => res.json());
  return (
    <div className={styles.contactMobile}>
      {Array.isArray(data) && data.length > 0 ? (
        <a href={`tel:${data[data.length - 1].phone}`}>
          <div>
            <FontAwesomeIcon icon={faPhone} />
          </div>
          <div>تماس با قالی شویی</div>
        </a>
      ) : (
        ""
      )}
    </div>
  );
}
