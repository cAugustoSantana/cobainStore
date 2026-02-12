import Link from "next/link";
import Header from "@/components/Header";
import Crosshair from "@/components/Crosshair";
import SideTrack from "@/components/SideTrack";

export const metadata = {
  title: "EL VACÍO | CHECKOUT SYSTEM",
};

export default function CheckoutPage() {
  return (
    <div className="layout-grid-checkout">
      <Header
        sub="SISTEMA DE ADQUISICIÓN — V.1.0"
        checkoutNav
      />

      <SideTrack text="PROTOCOLO_TRANSMISION_DATOS_ENCRIPTADOS" />

      <main className="main-checkout">
        <div className="section-header">01 — RESUMEN DE CARGA</div>
        <div className="cart-item">
          <div className="item-info">
            <div className="item-thumb">†</div>
            <div className="item-details">
              <span className="item-name">CAMISETA &quot;EXORCISMO&quot;</span>
              <span className="item-specs">SIZE: XL / COLOR: NOIR</span>
              <span className="item-specs">CANT: 01</span>
            </div>
          </div>
          <div style={{ fontSize: "0.8rem" }}>DOP 4,500</div>
        </div>
        <div className="cart-item">
          <div className="item-info">
            <div className="item-thumb">⚠</div>
            <div className="item-details">
              <span className="item-name">PANTALÓN &quot;TIGUERAPOPULISM&quot;</span>
              <span className="item-specs">SIZE: 34 / COLOR: MATTE BLACK</span>
              <span className="item-specs">CANT: 01</span>
            </div>
          </div>
          <div style={{ fontSize: "0.8rem" }}>DOP 8,200</div>
        </div>

        <div className="section-header" style={{ marginTop: "4rem" }}>02 — DESTINO DE ENVÍO</div>
        <form className="checkout-form">
          <div className="form-group">
            <label>NOMBRE COMPLETO</label>
            <input type="text" placeholder="ID_USUARIO" />
          </div>
          <div className="form-group">
            <label>CORREO ELECTRÓNICO</label>
            <input type="email" placeholder="USER@TERMINAL.COM" />
          </div>
          <div className="form-group full">
            <label>DIRECCIÓN DE ENTREGA</label>
            <input type="text" placeholder="CALLE, SECTOR, EDIFICIO" />
          </div>
          <div className="form-group">
            <label>CIUDAD</label>
            <input type="text" placeholder="SANTO DOMINGO" />
          </div>
          <div className="form-group">
            <label>CÓDIGO POSTAL</label>
            <input type="text" placeholder="10100" />
          </div>
        </form>

        <div className="section-header" style={{ marginTop: "4rem" }}>03 — MÉTODO DE PAGO</div>
        <form className="checkout-form">
          <div className="form-group full">
            <label>NÚMERO DE TARJETA</label>
            <input type="text" placeholder="0000 0000 0000 0000" />
          </div>
          <div className="form-group">
            <label>EXPIRACIÓN</label>
            <input type="text" placeholder="MM/YY" />
          </div>
          <div className="form-group">
            <label>CVC</label>
            <input type="password" placeholder="***" />
          </div>
        </form>
      </main>

      <aside className="summary-panel">
        <div className="order-summary-box">
          <Crosshair position="tl" />
          <Crosshair position="br" />
          <div className="section-header" style={{ fontSize: "0.6rem", marginBottom: "1.5rem" }}>ORDEN_FINAL</div>
          <div className="summary-row">
            <span>SUBTOTAL</span>
            <span>DOP 12,700</span>
          </div>
          <div className="summary-row">
            <span>ENVÍO</span>
            <span>DOP 350</span>
          </div>
          <div className="summary-row">
            <span>IMPUESTOS</span>
            <span>DOP 2,286</span>
          </div>
          <div className="summary-row total">
            <span>TOTAL</span>
            <span>DOP 15,336</span>
          </div>
          <button type="button" className="checkout-btn">CONFIRMAR ADQUISICIÓN</button>
          <div style={{ marginTop: "1.5rem", fontSize: "0.5rem", color: "var(--dim-color)", textAlign: "center" }}>
            AL CONFIRMAR, ACEPTAS QUE TODA VENTA ES FINAL.<br />
            EL COLAPSO ES INEVITABLE.
          </div>
        </div>
        <div style={{ fontSize: "0.6rem", color: "var(--dim-color)", lineHeight: 1.5 }}>
          <span className="status-tag">
            <span className="blink">●</span> SECURE_CONNECTION_ACTIVE
          </span>
          <p>LOS DATOS SON PROCESADOS A TRAVÉS DE TERMINALES ENCRIPTADAS. NO ALMACENAMOS RESIDUOS DIGITALES DE TU IDENTIDAD FINANCIERA.</p>
        </div>
      </aside>

      <footer style={{ gridColumn: "1 / -1", padding: "2rem", borderTop: "1px solid var(--border-color)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontSize: "0.6rem", color: "var(--dim-color)" }}>REF: 774-CKOUT / LOC: ZC-SDQ</div>
        <div style={{ fontSize: "0.6rem", color: "var(--dim-color)" }}>© 2024 EL VACÍO — NO SOMOS UNA MARCA.</div>
      </footer>
    </div>
  );
}
