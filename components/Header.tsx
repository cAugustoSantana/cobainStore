import Link from "next/link";

type HeaderProps = {
  activeNav?: "home" | "archivo" | "info";
  brandAsLink?: boolean;
  sub?: string;
  /** For checkout: single link "RETORNAR AL ARCHIVO" */
  checkoutNav?: boolean;
  /** Show CARRITO link in nav (homepage, product, archive, info) */
  showCart?: boolean;
};

const defaultSub = "EST. 2024 — 30 DE MAYO";

export default function Header({
  activeNav,
  brandAsLink = false,
  sub = defaultSub,
  checkoutNav = false,
  showCart = true,
}: HeaderProps) {
  const brand = brandAsLink ? (
    <Link href="/" className="brand-name">
      cobain©
    </Link>
  ) : (
    <span className="brand-name">cobain©</span>
  );

  return (
    <header>
      <div className="brand-block">
        {brand}
        <span className="brand-sub">{sub}</span>
      </div>
      <nav>
        {checkoutNav ? (
          <Link href="/archivo" style={{ fontSize: "0.7rem", color: "var(--dim-color)", textDecoration: "underline" }}>
            RETORNAR AL ARCHIVO
          </Link>
        ) : (
          <ul>
            <li>
              <Link href="/" className={activeNav === "home" ? "active" : undefined}>
                COLECCIÓN 01
              </Link>
            </li>
            <li>
              <Link href="/archivo" className={activeNav === "archivo" ? "active" : undefined}>
                ARCHIVO
              </Link>
            </li>
            <li>
              <Link href="/info" className={activeNav === "info" ? "active" : undefined}>
                INFO
              </Link>
            </li>
            {showCart && (
              <li>
                <Link href="/carrito">CARRITO</Link>
              </li>
            )}
          </ul>
        )}
      </nav>
    </header>
  );
}
