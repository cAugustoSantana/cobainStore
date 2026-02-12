"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Crosshair from "@/components/Crosshair";
import SideTrack from "@/components/SideTrack";

const sizes = [
  { id: "01", label: "01/S", out: false },
  { id: "02", label: "02/M", out: false },
  { id: "03", label: "03/L", out: false },
  { id: "04", label: "04/XL", out: true },
];

const productFooterLinks = [
  { label: "CARRITO (0)", href: "/carrito" },
  { label: "GUÍA DE TALLAS", href: "#" },
  { label: "INSTAGRAM", href: "#" },
];

export default function ProductPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [selectedSize, setSelectedSize] = useState("02");
  const [activeImage, setActiveImage] = useState(0);

  return (
    <>
      <Header activeNav="home" />
      <div className="product-layout">
        <SideTrack text="SISTEMA DE PROTECCIÓN TROPICAL — VOL 01" />

        <section className="product-visual-primary">
          <Crosshair position="tl" />
          <div className="main-image-container">
            <div className="placeholder-main">†</div>
            <div style={{ position: "absolute", top: "3rem", right: "3rem", fontSize: "0.6rem", color: "var(--dim-color)", textAlign: "right" }}>
              DETALLE 01A<br />
              MACRO_VIEW.RAW
            </div>
          </div>
          <div className="image-gallery-nav">
            {[1, 2, 3, 4].map((i) => (
              <button
                key={i}
                type="button"
                className={`gallery-thumb ${activeImage === i - 1 ? "active" : ""}`}
                onClick={() => setActiveImage(i - 1)}
              >
                [ {String(i).padStart(2, "0")} ]
              </button>
            ))}
          </div>
          <Crosshair position="br" />
        </section>

        <aside className="detail-info">
          <div className="product-header" style={{ marginBottom: "3rem" }}>
            <span className="product-cat">REFERENCIA: 00921-T</span>
            <h1 className="product-title-large">
              CAMISETA<br />
              &quot;EXORCISMO&quot;
            </h1>
            <div className="product-price-tag">DOP 4,500</div>
          </div>
          <div className="description-block">
            ALGODÓN DE ALTO GRAMAJE (320 GSM) TRATADO CON PROCESOS DE OXIDACIÓN MANUAL. CORTE OVERSIZED INSPIRADO EN LA ROPA DE TRABAJO INDUSTRIAL DE LOS AÑOS 90. CADA PIEZA ES ÚNICA DEBIDO AL PROCESO DE TINTE.
          </div>
          <div className="selection-area">
            <span className="selector-label">SELECCIONAR TALLA:</span>
            <div className="size-grid">
              {sizes.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={`size-option ${selectedSize === s.id ? "selected" : ""} ${s.out ? "out" : ""}`}
                  onClick={() => !s.out && setSelectedSize(s.id)}
                  disabled={s.out}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
          <Link href="/carrito">
            <button type="button" className="add-to-cart-btn">
              AÑADIR AL CARRITO [ + ]
            </button>
          </Link>
          <div className="technical-specs">
            <div className="spec-row">
              <span className="spec-label">ORIGEN</span>
              <span>SANTO DOMINGO, RD</span>
            </div>
            <div className="spec-row">
              <span className="spec-label">MATERIAL</span>
              <span>100% ALGODÓN PESADO</span>
            </div>
            <div className="spec-row">
              <span className="spec-label">COLOR</span>
              <span>NEGRO OXIDADO</span>
            </div>
            <div className="spec-row">
              <span className="spec-label">PESO</span>
              <span>0.45 KG</span>
            </div>
          </div>
        </aside>
      </div>

      <footer style={{ padding: "4rem 2rem", display: "flex", justifyContent: "space-between", alignItems: "flex-end", borderTop: "1px solid var(--border-color)" }}>
        <div className="big-text" style={{ fontSize: "8vw" }}>COLAPSO</div>
        <div className="footer-links">
          {productFooterLinks.map((link) => (
            <Link key={link.href} href={link.href}>{link.label}</Link>
          ))}
          <span style={{ color: "var(--dim-color)", marginTop: "1rem" }}>© 2024 EL VACÍO</span>
        </div>
      </footer>
    </>
  );
}
