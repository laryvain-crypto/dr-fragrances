import styles from "./Collections.module.css";

const collections = [
  {
    name: "Oud Madness",
    category: "The Masterpiece Collection",
    price: "From R350",
    desc: "A bold, resinous oud that commands every room. Dark, smoky, and utterly unforgettable.",
    notes: ["Oud", "Amber", "Musk", "Sandalwood"],
    badge: "Best Seller",
  },
  {
    name: "Tobacco Gourmand",
    category: "The Signature Range",
    price: "From R350",
    desc: "Sweet tobacco intertwined with warm vanilla and dark caramel. Luxury in every breath.",
    notes: ["Tobacco", "Vanilla", "Caramel", "Cedarwood"],
    badge: "Fan Favourite",
  },
  {
    name: "Ramz Lattafa",
    category: "The Prestige Collection",
    price: "From R350",
    desc: "An opulent oriental fragrance layered with spice, rose, and precious resins.",
    notes: ["Rose", "Saffron", "Oud", "Amber"],
    badge: null,
  },
  {
    name: "Yara Candy",
    category: "The Sweet Collection",
    price: "From R350",
    desc: "Playfully sweet yet refined. A fruity floral that leaves a lasting impression.",
    notes: ["Peach", "Jasmine", "Musk", "Vanilla"],
    badge: null,
  },
  {
    name: "Berrys Weekend Pink",
    category: "The Weekend Edition",
    price: "From R350",
    desc: "Fresh, vibrant, and carefree. The perfect companion for sun-soaked Cape Town days.",
    notes: ["Berries", "Citrus", "Rose", "White Musk"],
    badge: "New",
  },
  {
    name: "Yara Lattafa",
    category: "The Prestige Collection",
    price: "From R350",
    desc: "A sophisticated floral oriental that balances femininity with timeless elegance.",
    notes: ["Floral", "Oud", "Sandalwood", "Amber"],
    badge: null,
  },
];

export default function Collections() {
  return (
    <section id="collections" className={styles.section}>
      <div className={styles.header}>
        <p className={styles.eyebrow}>Our Offerings</p>
        <h2 className={styles.title}>Curated Collections</h2>
        <p className={styles.sub}>
          Each fragrance is a story — choose yours.
        </p>
      </div>

      <div className={styles.grid}>
        {collections.map((col, i) => (
          <div key={i} className={styles.card}>
            {col.badge && <span className={styles.badge}>{col.badge}</span>}
            <div className={styles.cardInner}>
              <div className={styles.icon}>
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <path d="M16 2L18 10H26L20 15L22 23L16 18L10 23L12 15L6 10H14L16 2Z" fill="none" stroke="#c9a84c" strokeWidth="1"/>
                  <circle cx="16" cy="16" r="6" stroke="#c9a84c" strokeWidth="0.5" strokeDasharray="2 2"/>
                </svg>
              </div>
              <p className={styles.category}>{col.category}</p>
              <h3 className={styles.name}>{col.name}</h3>
              <p className={styles.desc}>{col.desc}</p>
              <div className={styles.notes}>
                {col.notes.map((note, j) => (
                  <span key={j} className={styles.note}>{note}</span>
                ))}
              </div>
              <div className={styles.footer}>
                <span className={styles.price}>{col.price}</span>
                <a href="#contact" className={styles.btn}>Order Now</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
