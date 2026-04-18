import type { ReactNode } from "react";

/** Marks route so global main stripe is hidden — services page has its own hero band. */
export default function ServicesLayout({ children }: { children: ReactNode }) {
  return <div className="x-omit-main-stripe">{children}</div>;
}
