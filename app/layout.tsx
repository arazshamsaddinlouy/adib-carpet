import type { Metadata } from "next";
import "./globals.scss";
import { NextAuthProvider } from "./components/next-auth-provider";
import { ReduxProviders } from "./components/redux-provider";
import NextTopLoader from "nextjs-toploader";
import HomeContact from "./components/home-contact";

export const metadata: Metadata = {
  title: "قالی شویی روژین",
  description: "قالی شویی روژین",
  keywords: [
    "قالی شویی پونک",
    "قالی شویی ونک",
    "قالی شویی نزدیک",
    "قالی شویی تهران پارس",
    "قالی شویی پاسداران",
    "قالی شویی انقلاب",
    "قالی شویی ولیعصر",
    "قالی شویی تهران",
    "قالی شویی تهران سر",
    "قالی شویی شماره دو",
    "قالی شویی فلاح",
    "قالی شویی میدان قزوین",
    "قالی شویی ستارخان",
    "قالی شویی صادقیه",
    "قالی شویی مرزداران",
    "قالی شویی شهرک غرب",
    "قالی شویی",
    "قالی شویی فرحزاد",
    "قالی شویی سعادت آباد",
    "قالی شویی فرمانیه",
    "قالی شویی فرشته",
  ],

  openGraph: {
    title: "قالی شویی روژین",
    locale: "fa_IR",
    type: "website",
    images: "https://rozhincarpet.com/images/logo.jpg",
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa">
      <body>
        <NextAuthProvider>
          <ReduxProviders>
            <NextTopLoader showSpinner={false} />
            {children}
            <HomeContact />
          </ReduxProviders>
        </NextAuthProvider>
      </body>
    </html>
  );
}
