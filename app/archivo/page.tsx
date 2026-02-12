import Link from "next/link";
import Header from "@/components/Header";
import Crosshair from "@/components/Crosshair";

const archiveProducts = [
  { ref: "01-001", symbol: "†", title: "CAMISETA \"EXORCISMO\"", subtitle: "COL 01", price: "DOP 4,500", crosshair: "tl" as const },
  { ref: "01-002", symbol: "⚠", title: "CARGO \"TIGUERAPOPULISM\"", subtitle: "COL 01", price: "DOP 8,200", crosshair: null },
  { ref: "01-003", symbol: "∅", title: "HOODIE \"SANTUARIO\"", subtitle: "COL 01", price: "DOP 6,000", crosshair: null },
  { ref: "01-004", symbol: "⚔", title: "GORRA \"PLACA 001\"", subtitle: "COL 01", price: "DOP 2,500", crosshair: null },
  { ref: "01-005", symbol: "Σ", title: "CHAQUETA \"BUNKER\"", subtitle: "TEXTURIZADA", price: "DOP 12,000", crosshair: null },
  { ref: "01-006", symbol: "⚛", title: "MORRAL \"COLAPSO\"", subtitle: "CANVAS / CUERO", price: "DOP 5,800", crosshair: "tl" as const },
];

const archiveFooterLinks = [
  { label: "INSTAGRAM", href: "#" },
  { label: "POLÍTICA DE PRIVACIDAD", href: "#" },
  { label: "MÉTODOS DE PAGO", href: "#" },
];

export const metadata = {
  title: "ARCHIVO | EL VACÍO",
};

export default function ArchivoPage() {
  return (
    <div className="layout-grid-archivo">
      <Header activeNav="archivo" brandAsLink sub="EST. 2024 — ZONA COLONIAL" />

      <aside>
        <div className="filter-section">
          <span className="filter-title">CATEGORÍAS</span>
          <Link href="#" className="filter-link active">TODO <span>14</span></Link>
          <Link href="#" className="filter-link">PARTES SUPERIORES <span>6</span></Link>
          <Link href="#" className="filter-link">PARTES INFERIORES <span>4</span></Link>
          <Link href="#" className="filter-link">ACCESORIOS <span>4</span></Link>
        </div>
        <div className="filter-section">
          <span className="filter-title">ESTADO</span>
          <Link href="#" className="filter-link">DISPONIBLE</Link>
          <Link href="#" className="filter-link">AGOTADO</Link>
          <Link href="#" className="filter-link">PRÓXIMAMENTE</Link>
        </div>
        <div className="filter-section" style={{ marginTop: "auto" }}>
          <div className="brand-sub" style={{ marginBottom: "1rem" }}>INDEXACIÓN DE SISTEMAS v.1.02</div>
          <div style={{ fontSize: "0.6rem", color: "#666", fontFamily: "var(--font-main)" }}>
            COORD: 18.4757° N, 69.8821° W
          </div>
        </div>
      </aside>

      <main>
        <div className="archive-header">
          <h2 className="archive-title">ARCHIVO</h2>
          <span className="archive-count">[ CARGANDO 14 OBJETOS ]</span>
        </div>
        <div className="product-grid">
          {archiveProducts.map((p, i) => (
            <article key={i} className="product-card">
              {p.crosshair && <Crosshair position={p.crosshair} />}
              <span className="product-label">{p.ref}</span>
              <Link href="/producto/00921" style={{ position: "absolute", inset: 0, zIndex: 1 }} aria-label={p.title} />
              <div className="product-img">
                <div className="placeholder-rect">{p.symbol}</div>
              </div>
              <div className="product-meta">
                <div>
                  <div className="product-title">{p.title}</div>
                  <div style={{ fontSize: "0.6rem", color: "#666" }}>{p.subtitle}</div>
                </div>
                <div className="product-price">{p.price}</div>
              </div>
            </article>
          ))}
        </div>
      </main>

      <footer style={{ gridColumn: "1 / -1", padding: "4rem 2rem", borderTop: "1px solid var(--border-color)", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div className="big-text" style={{ fontSize: "8vw" }}>OBJETOS</div>
        <div className="footer-links">
          {archiveFooterLinks.map((link) => (
            <Link key={link.href} href={link.href}>{link.label}</Link>
          ))}
          <span style={{ color: "var(--dim-color)", marginTop: "1rem" }}>© 2024 EL VACÍO — SISTEMA DE REGISTRO</span>
        </div>
      </footer>
    </div>
  );
}
