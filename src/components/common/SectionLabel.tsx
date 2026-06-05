import type { ReactNode } from "react";

export default function SectionLabel({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return <p className={`section-label ${light ? "light" : ""}`}>{children}</p>;
}
