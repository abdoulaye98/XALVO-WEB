import type { ReactNode } from "react";

/** Marks route so global main stripe is hidden — shop keeps its own focal layout. */
export default function ShopLayout({ children }: { children: ReactNode }) {
  return <div className="x-omit-main-stripe">{children}</div>;
}
