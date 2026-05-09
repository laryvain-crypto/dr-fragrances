.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 28px 60px;
  transition: all 0.4s ease;
}

.scrolled {
  background: rgba(10, 10, 10, 0.95);
  backdrop-filter: blur(12px);
  padding: 18px 60px;
  border-bottom: 1px solid rgba(201, 168, 76, 0.15);
}

.logo {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 600;
  letter-spacing: 0.25em;
  color: var(--gold);
}

.logo span {
  color: var(--cream);
  margin-left: 2px;
}

.links {
  display: flex;
  align-items: center;
  gap: 48px;
  list-style: none;
}

.links li a {
  font-family: var(--font-body);
  font-size: 0.7rem;
  font-weight: 500;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--cream-dark);
  transition: color 0.3s;
  position: relative;
}

.links li a::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 1px;
  background: var(--gold);
  transition: width 0.3s ease;
}

.links li a:hover {
  color: var(--gold);
}

.links li a:hover::after {
  width: 100%;
}

.cta {
  background: transparent !important;
  border: 1px solid var(--gold) !important;
  color: var(--gold) !important;
  padding: 10px 24px !important;
  letter-spacing: 0.2em;
  transition: all 0.3s ease !important;
}

.cta:hover {
  background: var(--gold) !important;
  color: var(--black) !important;
}

.cta::after {
  display: none !important;
}

.burger {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
}

.burger span {
  display: block;
  width: 24px;
  height: 1px;
  background: var(--gold);
  transition: all 0.3s ease;
}

.burgerOpen span:nth-child(1) { transform: translateY(6px) rotate(45deg); }
.burgerOpen span:nth-child(2) { opacity: 0; }
.burgerOpen span:nth-child(3) { transform: translateY(-6px) rotate(-45deg); }

@media (max-width: 768px) {
  .nav { padding: 22px 24px; }
  .scrolled { padding: 16px 24px; }

  .burger { display: flex; }

  .links {
    position: fixed;
    top: 0; right: -100%;
    height: 100vh; width: 280px;
    background: var(--deep);
    flex-direction: column;
    justify-content: center;
    gap: 36px;
    padding: 60px 40px;
    border-left: 1px solid rgba(201,168,76,0.2);
    transition: right 0.4s ease;
  }

  .links.open { right: 0; }

  .links li a { font-size: 0.75rem; }
}
