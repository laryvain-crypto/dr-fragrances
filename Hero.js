import styles from "./About.module.css";

const stats = [
  { value: "10+", label: "Collections" },
  { value: "R350", label: "Starting Price" },
  { value: "CPT", label: "Based In" },
  { value: "100%", label: "Luxury" },
];

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.left}>
          <div className={styles.frame}>
            <div className={styles.frameInner}>
              <svg width="120" height="160" viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="20" y="60" width="80" height="90" rx="40" stroke="#c9a84c" strokeWidth="1"/>
                <rect x="45" y="40" width="30" height="25" rx="4" stroke="#c9a84c" strokeWidth="1"/>
                <line x1="60" y1="40" x2="60" y2="30" stroke="#c9a84c" strokeWidth="1"/>
                <circle cx="60" cy="26" r="4" stroke="#c9a84c" strokeWidth="1"/>
                <line x1="40" y1="105" x2="80" y2="105" stroke="rgba(201,168,76,0.3)" strokeWidth="0.5"/>
                <line x1="40" y1="115" x2="80" y2="115" stroke="rgba(201,168,76,0.3)" strokeWidth="0.5"/>
                <line x1="45" y1="125" x2="75" y2="125" stroke="rgba(201,168,76,0.3)" strokeWidth="0.5"/>
                <text x="60" y="92" textAnchor="middle" fill="#c9a84c" fontSize="8" fontFamily="Georgia" letterSpacing="2">DR</text>
              </svg>
              <p className={styles.brand}>Dr Fragrances</p>
              <p className={styles.brandSub}>Cape Town Luxury</p>
            </div>
          </div>
        </div>

        <div className={styles.right}>
          <p className={styles.eyebrow}>Our Story</p>
          <h2 className={styles.title}>
            Born From a Passion<br/><em>For the Extraordinary</em>
          </h2>
          <p className={styles.body}>
            Dr Fragrances was founded in Cape Town with one belief: luxury fragrance
            should be accessible to everyone who demands excellence. We curate the world's
            finest oriental, oud, and designer-inspired fragrances — and bring them
            directly to you.
          </p>
          <p className={styles.body}>
            Every bottle we sell is a statement. Whether you reach for a bold Oud Madness
            or a playful Yara Candy, you carry with you something that makes people
            stop, turn, and ask — <em>"What are you wearing?"</em>
          </p>

          <div className={styles.stats}>
            {stats.map((s, i) => (
              <div key={i} className={styles.stat}>
                <span className={styles.statValue}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
