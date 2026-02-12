import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Crosshair from "@/components/Crosshair";
import SideTrack from "@/components/SideTrack";
import type { FooterLink } from "@/components/Footer";

const homepageFooterLinks: FooterLink[] = [
  { label: "CARRITO (0)", href: "/carrito" },
  { label: "GUÍA DE TALLAS", href: "#" },
  { label: "INSTAGRAM", href: "#" },
];

const products = [
  { slug: "00921", symbol: "†", title: "CAMISETA \"EXORCISMO\"", subtitle: "ALGODÓN PESADO", price: "DOP 4,500", crosshair: "tl" as const },
  { slug: "00921", symbol: "⚠", title: "PANTALÓN CARGO \"TIGUERAPOPULISM\"", subtitle: "NYLON BALÍSTICO", price: "DOP 8,200", crosshair: "br" as const },
  { slug: "00921", symbol: "∅", title: "HOODIE \"SANTUARIO\"", subtitle: "OVERSIZED / NEGRO MATE", price: "DOP 6,000", crosshair: null },
  { slug: "00921", symbol: "⚔", title: "GORRA \"PLACA 001\"", subtitle: "BORDADO PLATA", price: "DOP 2,500", crosshair: "tl" as const },
];

export const metadata = {
  title: "EL VACÍO | SANTO DOMINGO",
};

export default function HomePage() {
  return (
    <div className="layout-grid-home">
      <Header activeNav="home" />

      <SideTrack text="SISTEMA DE PROTECCIÓN TROPICAL — VOL 01" />

      <section className="hero-visual">
        <div className="planet-sphere" />
        <div className="geometry-line" />
        <div style={{ position: "absolute", top: "10%", left: "10%", fontFamily: "var(--font-main)", fontSize: "0.6rem", color: "#555" }}>
          FIG. A<br />
          ORBITAL_DECAY
        </div>
        <div style={{ position: "absolute", bottom: "10%", right: "10%", fontFamily: "var(--font-main)", fontSize: "0.6rem", color: "#555", textAlign: "right" }}>
          REF: 00921<br />
          SECTOR_4
        </div>
      </section>

      <aside className="home-aside">
        <div>
          <Link href="/carrito" className="cart-status">
            CARRITO (0) — DOP $0.00
          </Link>
          <div style={{ marginTop: "2rem", fontFamily: "var(--font-main)", fontSize: "0.6rem", color: "var(--highlight-blue)" }}>
            <span className="blink">●</span> EN VIVO DESDE EL BARRIO
          </div>
        </div>
        <div className="manifesto">
          LA BELLEZA EN EL COLAPSO. ROPA DE TRABAJO PARA EL PURGATORIO TROPICAL.
          <br /><br />
          NO SOMOS UNA MARCA, SOMOS UNA ADVERTENCIA.
          <br /><br />
          HECHO A MANO BAJO EL SOL NEGRO.
        </div>
      </aside>

      <div className="product-grid">
        {products.map((p, i) => (
          <article key={i} className="product-card">
            {p.crosshair && <Crosshair position={p.crosshair} />}
            <Link href={`/producto/${p.slug}`} style={{ position: "absolute", inset: 0, zIndex: 1 }} aria-label={p.title} />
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

      <Footer
        bigText="RUIDO"
        links={homepageFooterLinks}
        copyright="© 2024 EL VACÍO"
      />
    </div>
  );
}
