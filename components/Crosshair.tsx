import React from "react";

type CrosshairProps = {
  position?: "tl" | "br" | "tr";
  className?: string;
};

export default function Crosshair({ position = "tl", className = "" }: CrosshairProps) {
  const posClass = position === "tl" ? "ch-tl" : position === "br" ? "ch-br" : "ch-tr";
  return <div className={`crosshair ${posClass} ${className}`} aria-hidden />;
}
