.section {
  padding: 120px 60px;
  background: var(--black);
  position: relative;
}

.section::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--gold-dark), transparent);
}

.container {
  max-width: 1100px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1.4fr;
  gap: 80px;
  align-items: center;
}

.left {
  display: flex;
  justify-content: center;
}

.frame {
  width: 320px;
  height: 400px;
  border: 1px solid rgba(201,168,76,0.2);
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.frame::before, .frame::after {
  content: '';
  position: absolute;
  width: 40px;
  height: 40px;
  border-color: var(--gold);
  border-style: solid;
}

.frame::before {
  top: -8px; left: -8px;
  border-width: 1px 0 0 1px;
}

.frame::after {
  bottom: -8px; right: -8px;
  border-width: 0 1px 1px 0;
}

.frameInner {
  text-align: center;
  padding: 40px;
}

.brand {
  font-family: var(--font-display);
  font-size: 1.4rem;
  font-weight: 500;
  color: var(--cream);
  letter-spacing: 0.1em;
  margin-top: 20px;
}

.brandSub {
  font-size: 0.6rem;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--gold);
  margin-top: 6px;
}

.right {}

.eyebrow {
  font-family: var(--font-body);
  font-size: 0.65rem;
  font-weight: 500;
  letter-spacing: 0.35em;
  text-transform: uppercase;
  color: var(--gold);
  margin-bottom: 20px;
}

.title {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 300;
  color: var(--cream);
  line-height: 1.2;
  margin-bottom: 32px;
}

.title em {
  font-style: italic;
  color: var(--gold-light);
}

.body {
  font-size: 0.85rem;
  line-height: 2;
  color: rgba(245,240,232,0.6);
  margin-bottom: 20px;
}

.body em {
  color: var(--cream);
  font-style: italic;
}

.stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1px;
  margin-top: 48px;
  background: rgba(201,168,76,0.1);
  border: 1px solid rgba(201,168,76,0.1);
}

.stat {
  background: var(--black);
  padding: 24px 16px;
  text-align: center;
}

.statValue {
  display: block;
  font-family: var(--font-display);
  font-size: 2rem;
  font-weight: 400;
  color: var(--gold);
}

.statLabel {
  display: block;
  font-size: 0.6rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: rgba(245,240,232,0.45);
  margin-top: 4px;
}

@media (max-width: 900px) {
  .container { grid-template-columns: 1fr; gap: 60px; }
  .left { display: none; }
  .stats { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 640px) {
  .section { padding: 80px 20px; }
}
