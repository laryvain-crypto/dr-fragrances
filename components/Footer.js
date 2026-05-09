import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <p className={styles.logo}>DR<span>FRAGRANCES</span></p>
          <p className={styles.tagline}>Smell Expensive. Stay Unforgettable.</p>
        </div>
        <nav className={styles.nav}>
          {["Collections", "About", "Contact"].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`}>{l}</a>
          ))}
        </nav>
      </div>
      <div className={styles.bottom}>
        <p>© {new Date().getFullYear()} Dr Fragrances · Cape Town, South Africa</p>
        <p>069 272 3329</p>
      </div>
    </footer>
  );
}
