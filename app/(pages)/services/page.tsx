import { Container } from "react-bootstrap";
import HomePrices from "../../components/home-prices/home-prices";
import HomeFeatures from "../../components/home-services/home-features";
import HomeServices from "../../components/home-services/home-services";
import OtherPageLayout from "../../components/other-pages-layout/_layout";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "خدمات - قالی شویی روژین",
};

export const dynamic = "force-dynamic";
export default async function services() {
  return (
    <OtherPageLayout>
      <Container>
        <HomeServices />
        <HomeFeatures />
        <HomePrices />
      </Container>
    </OtherPageLayout>
  );
}
