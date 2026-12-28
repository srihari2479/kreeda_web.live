"use client";

import { useEffect, useState } from "react";

/* Stays false for the first page load, so the home hero keeps its own opening. */
let visited = false;

/** Remounts on every route change: a navy curtain lifts and the new page rises in. */
export default function Template({ children }: { children: React.ReactNode }) {
  const [animate] = useState(() => visited);
  useEffect(() => {
    visited = true;
  }, []);

  return (
    <>
      {animate && <div aria-hidden className="curtain" />}
      <div className={animate ? "page-enter" : undefined}>{children}</div>
    </>
  );
}
