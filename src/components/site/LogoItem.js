import React from "react";
import Image from "next/image";

/** A platform logo, or its name as text while there is no logo file. */
export default function LogoItem({ logo, className = "" }) {
  if (logo.src) return <Image src={logo.src} alt={logo.alt} className={className} />;
  return <span className="whitespace-nowrap text-sm text-charcoal poppins-semibold">{logo.alt}</span>;
}
