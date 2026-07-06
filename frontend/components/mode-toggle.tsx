"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./theme-provider";

export function ModeToggle() {
  const { dark, toggle } = useTheme();
  return (
    <button aria-label="Toggle color mode" className="btn-ghost px-3" onClick={toggle}>
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
