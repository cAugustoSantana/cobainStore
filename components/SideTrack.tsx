import React from "react";

type SideTrackProps = {
  text: string;
  className?: string;
};

export default function SideTrack({ text, className = "" }: SideTrackProps) {
  return (
    <div className={`side-track ${className}`} style={{ gridColumn: 1 }} aria-hidden>
      {text}
    </div>
  );
}
