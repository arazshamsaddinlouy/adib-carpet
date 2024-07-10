import type { Metadata } from "next";
import "./globals.scss";
import { NextAuthProvider } from "./components/next-auth-provider";
import { ReduxProviders } from "./components/redux-provider";
import NextTopLoader from "nextjs-toploader";

export const metadata: Metadata = {
  title: "قالی شویی روژین",
  description: "قالی شویی روژین",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <NextAuthProvider>
          <ReduxProviders>
            <NextTopLoader showSpinner={false} />
            {children}
          </ReduxProviders>
        </NextAuthProvider>
      </body>
    </html>
  );
}
