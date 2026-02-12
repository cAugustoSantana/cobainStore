import Link from "next/link";
import Crosshair from "@/components/Crosshair";

const cartItems = [
  { symbol: "†", name: "CAMISETA \"EXORCISMO\"", meta: "TALLA: L / NEGRO", price: "DOP 4,500" },
  { symbol: "⚠", name: "PANTALÓN CARGO \"TIGUERAPOPULISM\"", meta: "TALLA: 32 / GRIS SÍLICE", price: "DOP 8,200", crosshair: true },
];

export const metadata = {
  title: "EL VACÍO | CARRITO",
};

export default function CarritoPage() {
  return (
    <div style={{ display: "flex", justifyContent: "center", minHeight: "100vh" }}>
      <div className="cart-view">
        <header>
          <div className="brand-name">EL VACÍO</div>
          <Link href="/" className="close-btn">[ CERRAR ]</Link>
        </header>

        <main className="cart-content">
          <span className="cart-title">ORDEN DE CARGA_V01</span>
          <ul className="cart-items">
            {cartItems.map((item, i) => (
              <li key={i} className="cart-item">
                {item.crosshair && <Crosshair position="tr" />}
                <div className="item-img">{item.symbol}</div>
                <div className="item-details">
                  <div className="item-header">
                    <div>
                      <div className="item-name">{item.name}</div>
                      <div className="item-meta">{item.meta}</div>
                    </div>
                    <div className="item-price">{item.price}</div>
                  </div>
                  <div className="item-controls">
                    <span className="quantity">QTY: 01</span>
                    <a href="#" className="remove-link">ELIMINAR</a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="empty-space">
            --------------------------------<br />
            FIN DE LA LISTA // END OF LIST
          </div>
        </main>

        <footer className="cart-footer">
          <div className="summary-row">
            <span>SUBTOTAL</span>
            <span>DOP 12,700.00</span>
          </div>
          <div className="summary-row" style={{ color: "var(--dim-color)" }}>
            <span>ENVÍO (ZONA METRO)</span>
            <span>DOP 300.00</span>
          </div>
          <div className="total-row">
            <span>TOTAL</span>
            <span>DOP 13,000.00</span>
          </div>
          <Link href="/checkout">
            <button type="button" className="checkout-btn">PROCEDER AL PAGO</button>
          </Link>
          <div style={{ marginTop: "1.5rem", fontSize: "0.55rem", color: "var(--dim-color)", textAlign: "center", letterSpacing: "0.1em" }}>
            TRANSACCIÓN ENCRIPTADA // PROTOCOLO VACÍO-SECURE
          </div>
        </footer>
      </div>
    </div>
  );
}
