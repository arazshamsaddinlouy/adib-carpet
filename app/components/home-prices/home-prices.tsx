import { Container } from "react-bootstrap";
import Header from "../header/header";
import styles from "./home-prices.module.scss";

export default function HomePrices() {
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
          <tr>
            <td>۱</td>
            <td>شستشوی عادی فرش ماشینی </td>
            <td>متری ۳۰,۰۰۰</td>
          </tr>
          <tr>
            <td>۲</td>
            <td>شستشوی های درجه یک، اعلاشویی و لکبرداری فرش ماشینی </td>
            <td>بازدید با توافق طرفین طبق قرارداد فی مابین</td>
          </tr>
          <tr>
            <td>۳</td>
            <td>شستشوی عادی فرش ماشینی </td>
            <td>متری ۳۰,۰۰۰</td>
          </tr>
          <tr>
            <td>۴</td>
            <td>شستشوی معمولی فرش دستباف </td>
            <td>متری ۴۴,۰۰۰</td>
          </tr>
          <tr>
            <td>۵</td>
            <td>شستشوی های درجه یک، اعلاشویی و لکبرداری فرش دستباف </td>
            <td>بازدید با توافق طرفین طبق قرارداد فی مابین</td>
          </tr>{" "}
          <tr>
            <td>۶</td>
            <td>شستشوی معمولی موکت (جدا از زمین) </td>
            <td>متری ۲۵,۰۰۰</td>
          </tr>
        </tbody>
      </table>
    </Container>
  );
}
