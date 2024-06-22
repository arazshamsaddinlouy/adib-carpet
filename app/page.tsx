"use client";
import MainHeader from "./components/main-header/MainHeader";
import Navbar from "./components/navbar";
import styles from "./page.module.scss";
export default function Home() {
  return (
    <main className={styles.main}>
      <Navbar />
      <MainHeader />
    </main>
  );
}
