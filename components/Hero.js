import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.grain} />
      <div className={styles.orb1} />
      <div className={styles.orb2} />

      <div className={styles.content}>
        <p className={styles.eyebrow}>Est. Cape Town · Since 2023</p>
        <h1 className={styles.title}>
          <span>DR</span>
          <em>Fragrances</em>
        </h1>
        <p className={styles.tagline}>Smell Expensive. Stay Unforgettable.</p>
        <div className={styles.divider}>
          <span />
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M6 0L7.5 4.5L12 6L7.5 7.5L6 12L4.5 7.5L0 6L4.5 4.5L6 0Z" fill="#c9a84c"/>
          </svg>
          <span />
        </div>
        <p className={styles.sub}>
          Luxury fragrances curated for those who refuse to be forgotten.<br/>
          From R350 · Free delivery in Cape Town.
        </p>
        <div className={styles.actions}>
          <a href="#collections" className={styles.btnPrimary}>Explore Collections</a>
          <a href="#contact" className={styles.btnGhost}>WhatsApp Us</a>
        </div>
      </div>

      <div className={styles.scrollHint}>
        <span>Scroll</span>
        <div className={styles.line} />
      </div>
    </section>
  );
}
