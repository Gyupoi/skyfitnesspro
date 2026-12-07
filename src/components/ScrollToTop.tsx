"use client";

import styles from "./ScrollToTop.module.css";

export default function ScrollToTop() {
  const handleClick = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button className={styles.button} type="button" onClick={handleClick}>
      Наверх ↑
    </button>
  );
}
