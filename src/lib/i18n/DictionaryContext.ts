"use client";

import { createContext } from "react";
import type { Dictionary } from "@/types/i18n";

export const DictionaryContext = createContext<Dictionary | null>(null);
