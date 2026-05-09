.section {
  padding: 120px 60px;
  background: var(--deep);
  position: relative;
}

.section::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--gold-dark), transparent);
}

.header {
  text-align: center;
  margin-bottom: 80px;
}

.eyebrow {
  font-family: var(--font-body);
  font-size: 0.65rem;
  font-weight: 500;
  letter-spacing: 0.35em;
  text-transform: uppercase;
  color: var(--gold);
  margin-bottom: 16px;
}

.title {
  font-family: var(--font-display);
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 300;
  color: var(--cream);
  font-style: italic;
}

.sub {
  font-size: 0.85rem;
  color: rgba(245,240,232,0.5);
  margin-top: 12px;
  letter-spacing: 0.05em;
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2px;
  max-width: 1200px;
  margin: 0 auto;
}

.card {
  position: relative;
  background: var(--black);
  overflow: hidden;
  transition: transform 0.4s ease;
}

.card:hover {
  transform: translateY(-4px);
  z-index: 2;
}

.card:hover .cardInner {
  border-color: rgba(201,168,76,0.4);
}

.cardInner {
  padding: 48px 36px;
  border: 1px solid rgba(201,168,76,0.1);
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: border-color 0.3s;
}

.badge {
  position: absolute;
  top: 20px;
  right: 20px;
  font-size: 0.6rem;
  font-weight: 600;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  background: var(--gold);
  color: var(--black);
  padding: 4px 10px;
  z-index: 2;
}

.icon {
  margin-bottom: 8px;
  opacity: 0.7;
}

.category {
  font-size: 0.6rem;
  font-weight: 500;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--gold);
}

.name {
  font-family: var(--font-display);
  font-size: 1.7rem;
  font-weight: 400;
  color: var(--cream);
  line-height: 1.2;
}

.desc {
  font-size: 0.8rem;
  line-height: 1.8;
  color: rgba(245,240,232,0.55);
  flex: 1;
}

.notes {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 4px;
}

.note {
  font-size: 0.6rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  border: 1px solid rgba(201,168,76,0.25);
  color: rgba(201,168,76,0.7);
  padding: 4px 10px;
}

.footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid rgba(201,168,76,0.1);
}

.price {
  font-family: var(--font-display);
  font-size: 1.1rem;
  color: var(--gold);
  font-weight: 400;
}

.btn {
  font-size: 0.6rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--black);
  background: var(--gold);
  padding: 10px 20px;
  transition: background 0.3s;
}

.btn:hover {
  background: var(--gold-light);
}

@media (max-width: 1024px) {
  .grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 640px) {
  .section { padding: 80px 20px; }
  .grid { grid-template-columns: 1fr; }
  .cardInner { padding: 36px 24px; }
}
