"use client";
import MainHeader from "./components/main-header/MainHeader";
import Navbar from "./components/navbar";
import styles from "./page.module.scss";
import Footer from "./components/footer";
import HomeIntro from "./components/home-intro/home-intro";
import HomeServices from "./components/home-services/home-services";
import HomeFeatures from "./components/home-services/home-features";
import HomePrices from "./components/home-prices/home-prices";
import HomeGallery from "./components/home-gallery/home-gallery";
import { SessionProvider } from "next-auth/react";

export default function Home() {
  return (
    <>
      <main className={styles.main}>
        <Navbar />
        <MainHeader />
        <HomeIntro />
        <HomeServices />
        <HomeFeatures />
        <HomePrices />
        <HomeGallery />
      </main>
      <Footer />
    </>
  );
}
