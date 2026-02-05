import React, { useState } from "react";
import styles from "./styles.module.css";

const burgerImgSrc = "/burger-simple-svgrepo-com.svg";

const Header = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  const links = (
    <ul>
      <li>
        <a href="">Home</a>
      </li>
      <li>
        <a href="">About</a>
      </li>
      <li>
        <a href="">Contacts</a>
      </li>
      <li>
        <a href="">Learn More</a>
      </li>
      <li>
        <a href="">Shop</a>
      </li>
    </ul>
  );

  return (
    <>
      <header className={styles.header}>
        <div className={styles.logo}>
          HarryPotter
          <span>Characters</span>
        </div>

        <nav className={styles.navList}>{links}</nav>

        <button
          className={styles.burgerBtn}
          onClick={() => {
            setMobileMenuOpen(!isMobileMenuOpen);
          }}
        >
          <img src={burgerImgSrc} alt="menu toggle" />
        </button>
      </header>

      <div
        className={`${styles.overlay} ${isMobileMenuOpen ? styles.overlayPosition : styles.overlayPositionHidden}`}
      >
        <nav className={styles.mobileNav}>{links}</nav>
      </div>
    </>
  );
};
export default Header;
