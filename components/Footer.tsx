import Link from "next/link";

export type FooterLink = {
  label: string;
  href: string;
};

type FooterProps = {
  bigText: string;
  links: FooterLink[];
  copyright?: string;
};

export default function Footer({ bigText, links, copyright = "© 2024 EL VACÍO" }: FooterProps) {
  return (
    <footer style={{ padding: "4rem 2rem", display: "flex", justifyContent: "space-between", alignItems: "flex-end", borderTop: "1px solid var(--border-color)" }}>
      <div className="big-text">{bigText}</div>
      <div className="footer-links">
        {links.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
        <span style={{ color: "var(--dim-color)", marginTop: "1rem", fontSize: "0.6rem" }}>{copyright}</span>
      </div>
    </footer>
  );
}
