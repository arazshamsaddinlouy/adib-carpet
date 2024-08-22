import { Container } from "react-bootstrap";
import Header from "../header/header";
import styles from "./home-prices.module.scss";
import { Price } from "@prisma/client";

export default async function HomePrices() {
  const { data: prices } = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/client/prices`,
    { next: { revalidate: 1 } }
  ).then((res) => res.json());
  return (
    <Container>
      <Header headerTitle="قیمت خدمات" />
      <p className={styles.contentForIntro}>قیمت ها بدون تخفیف میباشد</p>
      <table className={styles.tablePrice}>
        <thead>
          <tr>
            <th>ردیف</th>
            <th>نوع شستشو</th>
            <th>قیمت (به تومان)</th>
          </tr>
        </thead>
        <tbody>
          {prices.map((item: Price, index: number) => (
            <tr key={item.id}>
              <td>{index + 1}</td>
              <td>{item.name}</td>
              <td>{item.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Container>
  );
}
