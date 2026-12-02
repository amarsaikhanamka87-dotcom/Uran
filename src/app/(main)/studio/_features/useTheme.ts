"use client";

import { useState } from "react";

/** Studio theme. Dark is the default; the class goes on the studio root, not <html>. */
export function useTheme() {
  const [isDark, setIsDark] = useState(true);
  return { isDark, toggleTheme: () => setIsDark((dark) => !dark) };
}
