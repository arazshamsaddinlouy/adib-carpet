import MainHeader from "./components/main-header/MainHeader";
import Navbar from "./components/navbar";
import styles from "./page.module.scss";
import Footer from "./components/footer";
import HomeIntro from "./components/home-intro/home-intro";
import HomeServices from "./components/home-services/home-services";
import HomeFeatures from "./components/home-services/home-features";
import HomePrices from "./components/home-prices/home-prices";
import HomeGallery from "./components/home-gallery/home-gallery";

export default async function Home() {
  const prices = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/client/prices`
  ).then((res) => res.json());
  const settings = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/client/settings`
  ).then((res) => res.json());
  return (
    <>
      <main className={styles.main}>
        <Navbar settings={settings?.data} />
        <MainHeader />
        <HomeIntro />
        <HomeServices />
        <HomeFeatures />
        <HomePrices prices={prices?.data} />
        <HomeGallery />
      </main>
      <Footer />
    </>
  );
}
