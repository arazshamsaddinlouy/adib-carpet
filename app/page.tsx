import MainHeader from "./components/main-header/MainHeader";
import Navbar from "./components/navbar";
import styles from "./page.module.scss";
import Footer from "./components/footer";
import HomeIntro from "./components/home-intro/home-intro";
import HomeServices from "./components/home-services/home-services";
import HomeFeatures from "./components/home-services/home-features";
import HomePrices from "./components/home-prices/home-prices";
import HomeGallery from "./components/home-gallery/home-gallery";
import HomeBranches from "./components/home-branches";
import HomeArticles from "./components/home-articles/home-articles";
import HomeContactWashers from "./components/home-contact-washers";

export const dynamic = "force-dynamic";
export default async function Home() {
  return (
    <>
      <main className={styles.main}>
        <Navbar />
        <MainHeader />
        <HomeIntro />
        <HomeServices />
        <HomeFeatures />
        <HomeContactWashers />
        <HomeBranches />
        <HomePrices />
        <HomeArticles />
        <HomeGallery />
      </main>
      <Footer />
    </>
  );
}
