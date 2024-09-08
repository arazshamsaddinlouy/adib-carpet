import { useEffect, useState } from "react";
import styles from "./pagination.module.scss";

export default function Pagination({
  pageCount,
  handlePage,
}: {
  pageCount: number;
  handlePage: Function;
}) {
  const [pages, setPages] = useState<number[]>([]);
  useEffect(() => {
    if (pageCount > 0) {
      const p = [];
      for (let a = 1; a <= pageCount; a++) {
        p.push(a);
      }
      setPages(p);
    }
  }, [pageCount]);
  return (
    <ul className={styles.paginationWrapper}>
      {pages.map((p: number) => (
        <li key={`pagination-${p}`} onClick={() => handlePage(p)}>
          {p}
        </li>
      ))}
    </ul>
  );
}
