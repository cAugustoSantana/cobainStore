import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const infoFooterLinks = [
  { label: "INSTAGRAM", href: "#" },
  { label: "ENVÍOS", href: "#" },
];

export const metadata = {
  title: "INFO | EL VACÍO",
};

export default function InfoPage() {
  return (
    <div
      style={{
        maxWidth: "1440px",
        margin: "0 auto",
        borderLeft: "1px solid var(--border-color)",
        borderRight: "1px solid var(--border-color)",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Header activeNav="info" />

      <main
        style={{
          flex: 1,
          padding: "4rem 2rem",
          borderBottom: "1px solid var(--border-color)",
        }}
      >
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "3rem",
            marginBottom: "2rem",
            letterSpacing: "-0.05em",
          }}
        >
          INFO
        </h1>
        <p
          style={{
            fontSize: "0.75rem",
            lineHeight: 1.6,
            color: "var(--dim-color)",
            maxWidth: "560px",
          }}
        >
          EL VACÍO — EST. 2024, ZONA COLONIAL, SANTO DOMINGO.
          <br /><br />
          ROPA DE TRABAJO PARA EL PURGATORIO TROPICAL. HECHO A MANO BAJO EL SOL NEGRO.
          <br /><br />
          CONTACTO: COLECCIÓN 01, ARCHIVO Y ENVÍOS DISPONIBLES EN ESTE SITIO.
        </p>
        <Link
          href="/archivo"
          style={{ display: "inline-block", marginTop: "2rem", fontSize: "0.75rem" }}
        >
          IR AL ARCHIVO →
        </Link>
      </main>

      <footer
        style={{
          padding: "4rem 2rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          borderTop: "1px solid var(--border-color)",
        }}
      >
        <div className="big-text" style={{ fontSize: "8vw" }}>INFO</div>
        <div className="footer-links">
          {infoFooterLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
          <span style={{ color: "var(--dim-color)", marginTop: "1rem", fontSize: "0.6rem" }}>
            © 2024 EL VACÍO
          </span>
        </div>
      </footer>
    </div>
  );
}
