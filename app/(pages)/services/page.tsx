"use client";

import { Container } from "react-bootstrap";
import HomePrices from "../../components/home-prices/home-prices";
import HomeFeatures from "../../components/home-services/home-features";
import HomeServices from "../../components/home-services/home-services";
import OtherPageLayout from "../../components/other-pages-layout/_layout";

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
