import styles from "./article-details.module.scss";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    template: "%s | قالی شویی روژین",
    default: "مقاله",
  },
  description: "مقاله قالی شویی روژین",
  metadataBase: new URL("https://rozhincarpet.com"),
};
export default function ArticleDetails() {
  return <div>Article Details</div>;
}
